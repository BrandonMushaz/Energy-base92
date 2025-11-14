class GameState {
  constructor() {
    this.playerName = "Detective Morgan Vale";
    this.reputation = 50;
    this.relationships = {
      captain_reeves: 50,
      officer_torres: 50,
      dr_chen: 50
    };
    this.factionPower = {
      protesters: 0,
      corporations: 0,
      ai_rights: 0,
      tech_regulation: 0,
      government_corruption: 0,
      truth_seekers: 0
    };
    this.casesCompleted = [];
    this.decisions = [];
    this.endingTags = {
      justice_rewritten: 0,
      truth_preserved: 0,
      system_collapse: 0
    };
    this.ethicsProtocolsBypassed = 0;
    this.liesSubmitted = 0;
    this.truthsPreserved = 0;
  }

  addDecision(caseId, conclusion, data) {
    this.decisions.push({
      caseId,
      conclusion,
      timestamp: new Date().toISOString(),
      data
    });

    // Update reputation
    if (data.reputation_change) {
      this.reputation += data.reputation_change;
      this.reputation = Math.max(0, Math.min(100, this.reputation));
    }

    // Update relationships
    if (data.relationships) {
      for (const [character, change] of Object.entries(data.relationships)) {
        this.relationships[character] = (this.relationships[character] || 50) + change;
        this.relationships[character] = Math.max(0, Math.min(100, this.relationships[character]));
      }
    }

    // Update faction power
    if (data.faction_power) {
      for (const [faction, change] of Object.entries(data.faction_power)) {
        this.factionPower[faction] = (this.factionPower[faction] || 0) + change;
      }
    }

    // Track ending tags
    if (data.tags) {
      data.tags.forEach(tag => {
        if (this.endingTags.hasOwnProperty(tag)) {
          this.endingTags[tag]++;
        }
      });
    }

    // Track decision types
    if (data.tags) {
      if (data.tags.includes('revolutionary') || data.tags.includes('complicit')) {
        this.ethicsProtocolsBypassed++;
      }
    }
  }

  completeCase(caseId) {
    if (!this.casesCompleted.includes(caseId)) {
      this.casesCompleted.push(caseId);
    }
  }

  getRelationshipStatus(character) {
    const value = this.relationships[character] || 50;
    if (value >= 75) return "Trusts you completely";
    if (value >= 60) return "Respects your decisions";
    if (value >= 40) return "Neutral";
    if (value >= 25) return "Questions your methods";
    return "Has lost faith in you";
  }

  getReputationStatus() {
    if (this.reputation >= 75) return "Exemplary Agent";
    if (this.reputation >= 60) return "Respected Detective";
    if (this.reputation >= 40) return "Competent Officer";
    if (this.reputation >= 25) return "Questionable Record";
    return "On Thin Ice";
  }

  getDominantEnding() {
    const tags = this.endingTags;
    const max = Math.max(tags.justice_rewritten, tags.truth_preserved, tags.system_collapse);

    if (tags.truth_preserved === max && tags.truth_preserved > 0) {
      return 'truth_preserved';
    }
    if (tags.system_collapse === max && tags.system_collapse > 0) {
      return 'system_collapse';
    }
    if (tags.justice_rewritten === max && tags.justice_rewritten > 0) {
      return 'justice_rewritten';
    }

    return 'neutral';
  }

  getSummary() {
    return {
      reputation: this.reputation,
      reputationStatus: this.getReputationStatus(),
      casesCompleted: this.casesCompleted.length,
      relationships: this.relationships,
      factionPower: this.factionPower,
      endingTags: this.endingTags,
      dominantEnding: this.getDominantEnding()
    };
  }
}

module.exports = GameState;
