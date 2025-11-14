const inquirer = require('inquirer');
const GameState = require('./gameState');
const CaseHandler = require('./caseHandler');
const UI = require('./ui');
const chalk = require('chalk');

class EchoProtocol {
  constructor() {
    this.gameState = new GameState();
    this.caseHandler = new CaseHandler(this.gameState);
  }

  async start() {
    UI.clear();
    UI.printBanner();

    await this.showIntro();
    await this.playGame();
    await this.showEnding();
  }

  async showIntro() {
    console.log(chalk.white('\nWelcome, Agent.\n'));
    console.log(chalk.white('In this city, death is not the end of a story. It\'s the beginning of an investigation.'));
    console.log(chalk.white('Your Echo Device can replay the final 10 minutes of anyone\'s life.\n'));

    console.log(chalk.yellow('But here\'s the truth they don\'t tell you in training:\n'));
    console.log(chalk.white('Memories conflict. Data can be forged. Witnesses lie. AIs malfunction.'));
    console.log(chalk.white('You must decide which version of reality becomes official protocol.\n'));

    console.log(chalk.cyan.bold('Your decisions will shape the future of this city.\n'));

    await UI.wait(2000);

    const { agentName } = await inquirer.prompt([{
      type: 'input',
      name: 'agentName',
      message: 'Enter your agent name:',
      default: 'Morgan Vale'
    }]);

    this.gameState.playerName = agentName;

    UI.printInfo(`Welcome to the Echo Protocol, Agent ${agentName}.`);
    await UI.wait(1500);

    console.log(chalk.gray('\nYou have three cases waiting for you.\n'));
    console.log(chalk.gray('Each case will test your judgment, ethics, and loyalty.\n'));
    console.log(chalk.gray('Remember: The truth you choose becomes reality.\n'));

    await inquirer.prompt([{
      type: 'input',
      name: 'continue',
      message: 'Press ENTER to begin your first case...'
    }]);
  }

  async playGame() {
    const cases = [
      { id: 'case1', number: 1 },
      { id: 'case2', number: 2 },
      { id: 'case3', number: 3 }
    ];

    for (const caseInfo of cases) {
      await this.caseHandler.playCase(caseInfo.id, caseInfo.number);

      // Show briefing between cases (except after the last case)
      if (caseInfo.number < 3) {
        await this.intermission(caseInfo.number);
        const ready = await this.caseHandler.showBriefing();
        if (!ready) {
          console.log(chalk.yellow('\nTaking a moment to review your cases...'));
          await UI.wait(2000);
        }
      }
    }
  }

  async intermission(caseNumber) {
    UI.clear();
    console.log(chalk.cyan.bold(`\n╔════════════════════════════════════════╗`));
    console.log(chalk.cyan.bold(`║     CASE ${caseNumber} COMPLETE                   ║`));
    console.log(chalk.cyan.bold(`╚════════════════════════════════════════╝\n`));

    // Show personal messages from characters based on relationships
    await this.showPersonalMessages();

    await UI.wait(2000);
  }

  async showPersonalMessages() {
    const relationships = this.gameState.relationships;

    // Captain Reeves
    if (relationships.captain_reeves >= 70) {
      console.log(chalk.green(`\n👮‍♀️ Captain Reeves: "Good work, ${this.gameState.playerName}. Keep it up."`));
    } else if (relationships.captain_reeves <= 30) {
      console.log(chalk.red(`\n👮‍♀️ Captain Reeves: "I'm watching you closely, Agent. Very closely."`));
    }

    // Officer Torres
    if (relationships.officer_torres >= 70) {
      console.log(chalk.green(`\n👮 Officer Torres: "You're an inspiration, ${this.gameState.playerName}. Thank you."`));
    } else if (relationships.officer_torres <= 30) {
      console.log(chalk.red(`\n👮 Officer Torres: "I thought you were different... I was wrong."`));
    }

    // Dr. Chen
    if (relationships.dr_chen >= 70) {
      console.log(chalk.green(`\n🔬 Dr. Chen: "Your commitment to truth is admirable, Agent."`));
    } else if (relationships.dr_chen <= 30) {
      console.log(chalk.red(`\n🔬 Dr. Chen: "You're corrupting the very data meant to preserve truth."`));
    }

    if (this.gameState.reputation <= 25) {
      UI.printWarning('Your reputation is critically low. The department is questioning your judgment.');
    } else if (this.gameState.reputation >= 75) {
      UI.printSuccess('Your reputation is exemplary. You are trusted throughout the department.');
    }
  }

  async showEnding() {
    UI.clear();

    console.log(chalk.cyan.bold('\n╔════════════════════════════════════════════════════════════╗'));
    console.log(chalk.cyan.bold('║                    ALL CASES COMPLETE                      ║'));
    console.log(chalk.cyan.bold('╚════════════════════════════════════════════════════════════╝\n'));

    await UI.wait(2000);

    console.log(chalk.white('The city waits for your final report.\n'));
    console.log(chalk.white('Your decisions have shaped the world.\n'));

    await UI.wait(2000);

    // Determine ending
    const endingType = this.gameState.getDominantEnding();

    // Show ending cutscene
    UI.printEnding(endingType, this.gameState);

    // Show final relationships
    console.log(chalk.cyan.bold('\n╔═══════════ FINAL RELATIONSHIPS ════════════╗\n'));

    const chars = this.caseHandler.characters;
    for (const [charId, value] of Object.entries(this.gameState.relationships)) {
      const char = chars[charId];
      if (char) {
        const portrait = char.portrait || '👤';
        const status = this.gameState.getRelationshipStatus(charId);
        console.log(chalk.white(`  ${portrait} ${char.name}: ${status}`));
      }
    }

    console.log(chalk.cyan.bold('\n╚════════════════════════════════════════════╝\n'));

    // Show faction power balance
    console.log(chalk.cyan.bold('\n╔═══════════ FACTION INFLUENCE ══════════════╗\n'));

    const factions = this.gameState.factionPower;
    for (const [faction, power] of Object.entries(factions)) {
      if (power !== 0) {
        const factionName = faction.split('_').map(w =>
          w.charAt(0).toUpperCase() + w.slice(1)
        ).join(' ');

        const powerBar = this.getPowerBar(power);
        const powerText = power > 0 ? chalk.green(`+${power}`) : chalk.red(`${power}`);
        console.log(chalk.white(`  ${factionName}: ${powerBar} ${powerText}`));
      }
    }

    console.log(chalk.cyan.bold('\n╚════════════════════════════════════════════╝\n'));

    // Final quote based on ending
    this.showFinalQuote(endingType);

    await UI.wait(2000);

    const { playAgain } = await inquirer.prompt([{
      type: 'confirm',
      name: 'playAgain',
      message: 'Would you like to play again with different choices?',
      default: false
    }]);

    if (playAgain) {
      this.gameState = new GameState();
      this.caseHandler = new CaseHandler(this.gameState);
      await this.start();
    } else {
      console.log(chalk.cyan.bold('\n\nThank you for playing ECHO PROTOCOL.\n'));
      console.log(chalk.gray('Remember: Every choice echoes through eternity.\n'));
    }
  }

  getPowerBar(power) {
    const magnitude = Math.min(Math.abs(power), 50);
    const bars = Math.floor(magnitude / 10);
    const color = power > 0 ? chalk.green : chalk.red;

    return color('█'.repeat(bars)) + chalk.gray('░'.repeat(5 - bars));
  }

  showFinalQuote(endingType) {
    console.log(chalk.gray.italic('\n"'));
    switch (endingType) {
      case 'truth_preserved':
        console.log(chalk.gray.italic('The truth is rarely pure and never simple.'));
        console.log(chalk.gray.italic('But it is always worth preserving.'));
        break;
      case 'justice_rewritten':
        console.log(chalk.gray.italic('Justice is not what was, but what should be.'));
        console.log(chalk.gray.italic('Sometimes, we must write a better world into existence.'));
        break;
      case 'system_collapse':
        console.log(chalk.gray.italic('When the system is corrupt, the only moral choice'));
        console.log(chalk.gray.italic('is to tear it down and build anew.'));
        break;
      default:
        console.log(chalk.gray.italic('The work continues. The echoes never stop.'));
        console.log(chalk.gray.italic('Tomorrow, there will be another case.'));
    }
    console.log(chalk.gray.italic('"'));
    console.log(chalk.gray(`\n          - Agent ${this.gameState.playerName}\n`));
  }
}

// Start the game
const game = new EchoProtocol();
game.start().catch(err => {
  console.error('Game error:', err);
  process.exit(1);
});
