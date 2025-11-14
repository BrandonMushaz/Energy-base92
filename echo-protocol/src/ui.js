const chalk = require('chalk');

class UI {
  static clear() {
    console.clear();
  }

  static printBanner() {
    console.log(chalk.cyan.bold('\n╔══════════════════════════════════════════════════════════════╗'));
    console.log(chalk.cyan.bold('║              ███████╗ ██████╗██╗  ██╗ ██████╗              ║'));
    console.log(chalk.cyan.bold('║              ██╔════╝██╔════╝██║  ██║██╔═══██╗             ║'));
    console.log(chalk.cyan.bold('║              █████╗  ██║     ███████║██║   ██║             ║'));
    console.log(chalk.cyan.bold('║              ██╔══╝  ██║     ██╔══██║██║   ██║             ║'));
    console.log(chalk.cyan.bold('║              ███████╗╚██████╗██║  ██║╚██████╔╝             ║'));
    console.log(chalk.cyan.bold('║              ╚══════╝ ╚═════╝╚═╝  ╚═╝ ╚═════╝              ║'));
    console.log(chalk.cyan.bold('║                      PROTOCOL                               ║'));
    console.log(chalk.cyan.bold('╚══════════════════════════════════════════════════════════════╝'));
    console.log(chalk.gray('        The last 10 minutes. Infinite versions. One truth.\n'));
  }

  static printDivider() {
    console.log(chalk.gray('━'.repeat(70)));
  }

  static printLocation(location) {
    console.log(chalk.yellow.bold(`\n📍 LOCATION: ${location}\n`));
  }

  static printScene(description) {
    console.log(chalk.white(description));
    this.printDivider();
  }

  static printCharacter(character) {
    const portrait = character.portrait || '👤';
    console.log(chalk.cyan.bold(`\n${portrait} ${character.name.toUpperCase()}`));
    console.log(chalk.gray(`   ${character.role}`));
    if (character.bio) {
      console.log(chalk.white(`   ${character.bio}`));
    }
  }

  static printEcho(title, content, source, reliability) {
    console.log(chalk.magenta.bold(`\n⟲ ECHO PLAYBACK: ${title}`));
    console.log(chalk.gray(`   Source: ${source} | Reliability: ${this.getReliabilityColor(reliability)}`));
    console.log(chalk.white(`\n   ${content}\n`));
    this.printDivider();
  }

  static getReliabilityColor(reliability) {
    switch (reliability) {
      case 'high': return chalk.green('HIGH');
      case 'medium': return chalk.yellow('MEDIUM');
      case 'low': return chalk.red('LOW');
      case 'corrupted': return chalk.red.bold('CORRUPTED');
      default: return chalk.gray('UNKNOWN');
    }
  }

  static printDecisionPrompt() {
    console.log(chalk.yellow.bold('\n⚖️  DECISION REQUIRED\n'));
    console.log(chalk.white('You must submit your report. Which version of events will you record as official protocol?\n'));
  }

  static printConsequence(text) {
    console.log(chalk.white(`\n${text}\n`));
  }

  static printStatus(gameState) {
    console.log(chalk.cyan.bold('\n╔═══════════════ AGENT STATUS ═══════════════╗'));
    console.log(chalk.white(`  Reputation: ${this.getReputationBar(gameState.reputation)} ${gameState.reputation}/100`));
    console.log(chalk.white(`  Status: ${this.getStatusColor(gameState.getReputationStatus())}`));
    console.log(chalk.cyan.bold('╚════════════════════════════════════════════╝\n'));
  }

  static getReputationBar(value) {
    const filled = Math.floor(value / 10);
    const empty = 10 - filled;
    let bar = '';

    for (let i = 0; i < filled; i++) {
      if (value >= 75) bar += chalk.green('█');
      else if (value >= 40) bar += chalk.yellow('█');
      else bar += chalk.red('█');
    }

    for (let i = 0; i < empty; i++) {
      bar += chalk.gray('░');
    }

    return bar;
  }

  static getStatusColor(status) {
    if (status.includes('Exemplary')) return chalk.green(status);
    if (status.includes('Respected')) return chalk.cyan(status);
    if (status.includes('Competent')) return chalk.yellow(status);
    if (status.includes('Questionable')) return chalk.red(status);
    return chalk.red.bold(status);
  }

  static printRelationships(relationships, characters) {
    console.log(chalk.cyan.bold('\n╔═════════════ RELATIONSHIPS ════════════════╗\n'));

    for (const [charId, value] of Object.entries(relationships)) {
      const char = characters[charId];
      if (char) {
        const portrait = char.portrait || '👤';
        const status = this.getRelationshipStatus(value);
        console.log(chalk.white(`  ${portrait} ${char.name}: ${status} (${value}/100)`));
      }
    }

    console.log(chalk.cyan.bold('\n╚════════════════════════════════════════════╝\n'));
  }

  static getRelationshipStatus(value) {
    if (value >= 75) return chalk.green('●●●●●');
    if (value >= 60) return chalk.green('●●●●') + chalk.gray('○');
    if (value >= 40) return chalk.yellow('●●●') + chalk.gray('○○');
    if (value >= 25) return chalk.red('●●') + chalk.gray('○○○');
    return chalk.red('●') + chalk.gray('○○○○');
  }

  static printEnding(endingType, gameState) {
    this.clear();
    this.printDivider();

    switch (endingType) {
      case 'truth_preserved':
        console.log(chalk.cyan.bold('\n✓ ENDING: TRUTH PRESERVED\n'));
        console.log(chalk.white('You followed every echo honestly, no matter the cost.'));
        console.log(chalk.white('The city knows you as the agent who never lied,'));
        console.log(chalk.white('who valued truth above convenience, above politics, above self.'));
        console.log(chalk.white('\nThe echoes remember. History will judge you kindly.\n'));
        break;

      case 'justice_rewritten':
        console.log(chalk.yellow.bold('\n⚖️  ENDING: JUSTICE REWRITTEN\n'));
        console.log(chalk.white('You shaped the world into peace, even if you lied.'));
        console.log(chalk.white('Your reports created the reality the city needed,'));
        console.log(chalk.white('not always the reality that was. Justice is what you make it.'));
        console.log(chalk.white('\nThe world is better. Does the truth matter?\n'));
        break;

      case 'system_collapse':
        console.log(chalk.red.bold('\n⚠️  ENDING: SYSTEM COLLAPSE\n'));
        console.log(chalk.white('Your contradictions exposed the rot at the core.'));
        console.log(chalk.white('The Echo Protocol is under investigation.'));
        console.log(chalk.white('The system that relied on your judgment has fallen.'));
        console.log(chalk.white('\nFrom chaos, something new will emerge. You ensured that.\n'));
        break;

      default:
        console.log(chalk.gray.bold('\n◆ ENDING: THE PROTOCOL CONTINUES\n'));
        console.log(chalk.white('You completed your cases. The city moves on.'));
        console.log(chalk.white('Another day, another echo, another decision.'));
        console.log(chalk.white('\nThe work is never done.\n'));
    }

    this.printDivider();
    console.log(chalk.white('\nFINAL STATISTICS:'));
    console.log(chalk.white(`  Cases Completed: ${gameState.casesCompleted.length}`));
    console.log(chalk.white(`  Final Reputation: ${gameState.reputation}/100 (${gameState.getReputationStatus()})`));
    console.log(chalk.white(`  Ethics Protocols Bypassed: ${gameState.ethicsProtocolsBypassed}`));
    console.log(chalk.white(`\n  Ending Tags:`));
    console.log(chalk.white(`    Truth Preserved: ${gameState.endingTags.truth_preserved}`));
    console.log(chalk.white(`    Justice Rewritten: ${gameState.endingTags.justice_rewritten}`));
    console.log(chalk.white(`    System Collapse: ${gameState.endingTags.system_collapse}`));
    this.printDivider();

    console.log(chalk.cyan('\n\nThank you for playing ECHO PROTOCOL.\n'));
  }

  static async wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  static async typewriterEffect(text, speed = 30) {
    for (const char of text) {
      process.stdout.write(char);
      await this.wait(speed);
    }
    console.log();
  }

  static printCaseTitle(caseNumber, title) {
    console.log(chalk.cyan.bold(`\n╔═══════════════════════════════════════════════════════════╗`));
    console.log(chalk.cyan.bold(`║  CASE ${caseNumber}: ${title.toUpperCase().padEnd(47)}║`));
    console.log(chalk.cyan.bold(`╚═══════════════════════════════════════════════════════════╝\n`));
  }

  static printWarning(text) {
    console.log(chalk.red.bold(`\n⚠️  WARNING: ${text}\n`));
  }

  static printSuccess(text) {
    console.log(chalk.green.bold(`\n✓ ${text}\n`));
  }

  static printInfo(text) {
    console.log(chalk.blue(`\nℹ️  ${text}\n`));
  }
}

module.exports = UI;
