const inquirer = require('inquirer');
const UI = require('./ui');
const fs = require('fs');
const path = require('path');

class CaseHandler {
  constructor(gameState) {
    this.gameState = gameState;
    this.characters = this.loadCharacters();
    this.cases = this.loadCases();
  }

  loadCharacters() {
    const data = fs.readFileSync(
      path.join(__dirname, '../assets/characters/profiles.json'),
      'utf8'
    );
    return JSON.parse(data);
  }

  loadCases() {
    const data = fs.readFileSync(
      path.join(__dirname, '../data/cases.json'),
      'utf8'
    );
    return JSON.parse(data);
  }

  async playCase(caseId, caseNumber) {
    const caseData = this.cases[caseId];

    if (!caseData) {
      console.log('Case not found!');
      return;
    }

    UI.clear();
    UI.printCaseTitle(caseNumber, caseData.title);

    // Introduction
    console.log(chalk.white(caseData.description));
    await UI.wait(2000);

    UI.printLocation(caseData.location);
    UI.printScene(caseData.scene);

    await inquirer.prompt([{
      type: 'input',
      name: 'continue',
      message: 'Press ENTER to begin investigation...'
    }]);

    // Show victim
    const victim = this.characters[caseData.victim];
    if (victim) {
      UI.clear();
      console.log(chalk.red.bold('\n⚰️  VICTIM PROFILE\n'));
      UI.printCharacter(victim);
      await UI.wait(2000);
    }

    // Play each echo
    await this.playEchoes(caseData);

    // Make decision
    await this.makeDecision(caseData, caseId);

    this.gameState.completeCase(caseId);
  }

  async playEchoes(caseData) {
    const echoes = Object.values(caseData.echoes);

    for (let i = 0; i < echoes.length; i++) {
      await inquirer.prompt([{
        type: 'input',
        name: 'continue',
        message: `Press ENTER to replay echo ${i + 1}/${echoes.length}...`
      }]);

      UI.clear();
      const echo = echoes[i];
      const sourceChar = this.characters[echo.source];

      if (sourceChar) {
        UI.printCharacter(sourceChar);
      }

      UI.printEcho(
        echo.title,
        echo.content,
        sourceChar ? sourceChar.name : 'Unknown',
        echo.reliability
      );

      if (echo.suggests !== 'uncertain' && echo.suggests !== 'unknown') {
        console.log(chalk.gray(`   This echo suggests: ${echo.suggests.toUpperCase()}`));
      }

      await UI.wait(2000);
    }
  }

  async makeDecision(caseData, caseId) {
    await inquirer.prompt([{
      type: 'input',
      name: 'continue',
      message: 'Press ENTER to submit your report...'
    }]);

    UI.clear();
    UI.printDecisionPrompt();

    const conclusions = caseData.conclusions;
    const choices = Object.entries(conclusions).map(([key, value]) => ({
      name: this.formatConclusionChoice(key, value.report),
      value: key
    }));

    const { decision } = await inquirer.prompt([{
      type: 'list',
      name: 'decision',
      message: 'Your official report:',
      choices: choices
    }]);

    // Confirmation for major decisions
    const chosenConclusion = conclusions[decision];

    if (chosenConclusion.tags &&
        (chosenConclusion.tags.includes('revolutionary') ||
         chosenConclusion.tags.includes('complicit'))) {
      UI.printWarning('This decision may have severe consequences.');

      const { confirm } = await inquirer.prompt([{
        type: 'confirm',
        name: 'confirm',
        message: 'Are you sure you want to proceed?',
        default: false
      }]);

      if (!confirm) {
        console.log(chalk.yellow('\nReturning to decision...'));
        await UI.wait(1000);
        return await this.makeDecision(caseData, caseId);
      }
    }

    // Apply decision
    this.gameState.addDecision(caseId, decision, chosenConclusion);

    // Show consequences
    UI.clear();
    console.log(chalk.cyan.bold('\n⟳ REPORT SUBMITTED\n'));
    UI.printConsequence(chosenConclusion.consequences);

    // Show relationship changes
    if (chosenConclusion.relationships) {
      console.log(chalk.yellow.bold('\nRELATIONSHIP CHANGES:'));
      for (const [charId, change] of Object.entries(chosenConclusion.relationships)) {
        const char = this.characters[charId];
        if (char) {
          const changeText = change > 0 ?
            chalk.green(`+${change}`) :
            chalk.red(`${change}`);
          console.log(chalk.white(`  ${char.portrait} ${char.name}: ${changeText}`));
        }
      }
    }

    // Show reputation change
    if (chosenConclusion.reputation_change) {
      const change = chosenConclusion.reputation_change;
      const changeText = change > 0 ?
        chalk.green(`+${change}`) :
        chalk.red(`${change}`);
      console.log(chalk.yellow.bold(`\nREPUTATION CHANGE: ${changeText}`));
      console.log(chalk.white(`New reputation: ${this.gameState.reputation}/100`));
    }

    await inquirer.prompt([{
      type: 'input',
      name: 'continue',
      message: 'Press ENTER to continue...'
    }]);
  }

  formatConclusionChoice(key, report) {
    const formatted = key.split('_').map(word =>
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
    return `${formatted}: ${report}`;
  }

  async showBriefing() {
    UI.clear();
    UI.printStatus(this.gameState);
    UI.printRelationships(this.gameState.relationships, this.characters);

    const { ready } = await inquirer.prompt([{
      type: 'confirm',
      name: 'ready',
      message: 'Ready to proceed to the next case?',
      default: true
    }]);

    return ready;
  }
}

// Need to import chalk for the formatConclusionChoice
const chalk = require('chalk');

module.exports = CaseHandler;
