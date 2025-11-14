# ECHO PROTOCOL - Game Design Document

## Executive Summary

**Title:** Echo Protocol
**Genre:** Detective Thriller / Interactive Narrative
**Platform:** Terminal/CLI (Node.js)
**Target Audience:** Players who enjoy detective games, moral choices, and branching narratives
**Core Loop:** Investigate → Replay Echoes → Make Decision → Face Consequences

## Core Gameplay Mechanics (20 marks)

### Echo Replay System
The central mechanic that drives all gameplay:

1. **Echo Scanning**
   - Player arrives at crime scene
   - Can scan victim and witnesses
   - Each echo shows 10 minutes from that person's perspective

2. **Echo Characteristics**
   - **Reliability Levels:**
     - **High:** Direct experience, clear memory
     - **Medium:** Secondhand info, partial view
     - **Low:** Corrupted data, uncertain
     - **Corrupted:** Damaged, requires restoration

3. **Perspective Variation**
   - Same event, different viewpoints
   - Each echo contradicts others in subtle or major ways
   - No single "correct" version exists

4. **Decision Making**
   - Choose which echo to submit as official
   - Can combine elements from multiple echoes
   - Can rule "inconclusive" for safety

### Consequence System

Every decision creates ripples:

1. **Immediate Consequences**
   - Report accepted/questioned
   - Case closed/remains open
   - Direct story outcomes

2. **Reputation Changes** (-30 to +30)
   - Affects how future reports are received
   - Low reputation = harder to justify controversial decisions
   - High reputation = trusted even on edge cases

3. **Relationship Dynamics** (0-100 per character)
   - Characters remember your choices
   - React differently in later cases
   - Provide or withhold information
   - Support or oppose your decisions

4. **Faction Power Shifts**
   - Six factions affected by decisions:
     - Protesters vs Corporations
     - AI Rights vs Tech Regulation
     - Government Corruption vs Truth Seekers
   - Power balance determines ending possibilities

## Branching Narrative Design (20 marks)

### Case Structure

Each case follows this structure:

```
Introduction → Scene Setup → Character Introduction
    ↓
Echo 1 Playback → Echo 2 → Echo 3 → Echo 4
    ↓
Decision Point (3-5 options)
    ↓
Consequences Branch → Relationship Changes → Story Impact
    ↓
Next Case (influenced by previous decisions)
```

### Case 1: The Fallen Voice

**Branch Options:**
1. **Murder Ruling**
   - Consequence: Protest movement gains power
   - Corporate investigations begin
   - Captain Reeves questions evidence (-15)
   - Officer Torres supports you (+20)
   - Tags: [justice_rewritten, activist]

2. **Accident Ruling**
   - Consequence: Case closed quickly
   - Protests lose momentum
   - Captain Reeves satisfied (+20)
   - Tags: [system_collapse, pragmatic]

3. **Suicide Ruling**
   - Consequence: Mental health focus
   - Moderate reaction from all parties
   - Tags: [truth_preserved, compassionate]

4. **Inconclusive**
   - Consequence: All parties dissatisfied
   - Case remains open
   - Minor reputation hit
   - Tags: [truth_preserved, cautious]

### Case 2: Silicon Heart

**Branch Options:**
1. **AI Guilty (Murder)**
   - Consequence: AI rights setback
   - Strict regulations passed
   - Dr. Chen strongly disagrees (-25)
   - Tags: [justice_rewritten, law_and_order]

2. **Virus Theory (External Attack)**
   - Consequence: ARIA cleared but deactivated
   - Search for hacker begins
   - Moderate approval
   - Tags: [truth_preserved, investigative]

3. **Self-Defense (AI Rights)**
   - Consequence: Revolutionary ruling
   - AI gains protections
   - Career risk, Captain furious (-30)
   - Tags: [system_collapse, revolutionary]

4. **Inconclusive**
   - Consequence: Legal limbo
   - Both sides wait
   - Tags: [truth_preserved, cautious]

### Case 3: Silent Witness

**Branch Options:**
1. **Restore Echo (Full Truth)**
   - Consequence: Senator arrested
   - Witness in danger
   - Corruption exposed
   - Tags: [truth_preserved, idealistic]
   - **Can unlock: Truth Preserved ending**

2. **Partial Restore (Compromise)**
   - Consequence: Murder confirmed, no link to Senator
   - Witness safe, corruption continues
   - Tags: [justice_rewritten, pragmatic]

3. **Leave Corrupted (Protect Witness)**
   - Consequence: Senator escapes
   - Witness family safe
   - Truth buried
   - Tags: [system_collapse, complicit]

4. **Expose Everything (Leak to Press)**
   - Consequence: Immediate chaos
   - Career over, folk hero status
   - System begins collapse
   - Tags: [system_collapse, revolutionary]
   - **Can unlock: System Collapse ending**

### Ending Calculation

The game tracks three ending tag categories:

```javascript
endingTags: {
  truth_preserved: 0,     // Honest, evidence-based decisions
  justice_rewritten: 0,   // Pragmatic, society-focused decisions
  system_collapse: 0      // Revolutionary, system-challenging decisions
}
```

**Ending Determination:**
- **Truth Preserved:** Highest truth_preserved tags
  - "You followed every echo honestly, no matter the cost"
  - Requires consistent evidence-based reasoning
  - Often means difficult relationships

- **Justice Rewritten:** Highest justice_rewritten tags
  - "You shaped the world into peace, even if you lied"
  - Requires high reputation maintenance
  - Balance between truth and outcomes

- **System Collapse:** Highest system_collapse tags
  - "Your contradictions exposed corruption, leading to chaos"
  - Can result from revolutionary choices OR inconsistency
  - Low reputation acceptable

- **Neutral:** No dominant pattern
  - "The Protocol Continues"
  - Default ending for balanced play

### Branch Impact Matrix

| Decision Type | Reputation | Relationships | Faction Power | Ending Tag |
|--------------|------------|---------------|---------------|------------|
| Truth-based | Variable | Dr. Chen ↑ | Balanced | Truth Preserved |
| Safety-first | ↑ | Captain ↑ | Status quo | Justice Rewritten |
| Revolutionary | ↓↓ | Mixed | Major shift | System Collapse |
| Inconclusive | ↓ | All neutral | Minimal | Truth Preserved |

## Character System

### Relationship Mechanics

Each character has:
- **Base relationship:** 50/100
- **Personality type:** Determines reaction patterns
- **Decision triggers:** Specific choices they care about

**Captain Sarah Reeves:**
- Values: Results, efficiency, department reputation
- Positive triggers: Safe decisions, high reputation
- Negative triggers: Controversial rulings, delays
- Relationship effects:
  - 75+: Backs your decisions publicly
  - 25-: Threatens disciplinary action

**Officer Miguel Torres:**
- Values: Justice, idealism, helping victims
- Positive triggers: Pro-victim rulings, exposing wrongdoing
- Negative triggers: Cover-ups, corporate favoritism
- Relationship effects:
  - 75+: Provides extra information
  - 25-: Requests transfer away from you

**Dr. Alan Chen:**
- Values: Data integrity, scientific truth, unaltered echoes
- Positive triggers: Evidence-based decisions, refusing to manipulate data
- Negative triggers: Ignoring evidence, political decisions
- Relationship effects:
  - 75+: Offers advanced analysis tools
  - 25-: Refuses to certify your reports

### Witness & Suspect Characters

Each case features 4-5 additional characters:
- Unique personality and motives
- Emoji-based portraits for quick identification
- Detailed backstories in profiles.json
- Believable perspectives that conflict

## Technical Implementation

### Game State Management

```javascript
GameState {
  reputation: 0-100
  relationships: { character_id: 0-100 }
  factionPower: { faction: -100 to +100 }
  casesCompleted: []
  decisions: []
  endingTags: { type: count }
}
```

### Decision Recording

Every choice stores:
- Case ID
- Conclusion chosen
- Timestamp
- All consequence data
- Enables replay analysis

### Data-Driven Design

All content in JSON files:
- `cases.json`: Complete case data, echoes, branches
- `profiles.json`: All character information
- Easy to modify or add new cases
- No hardcoded story elements

## User Experience Design

### Visual Hierarchy

1. **Banners** - Cyan bold, ASCII art
2. **Scene descriptions** - White text
3. **Character names** - Cyan bold with emoji
4. **Echo content** - White with magenta title
5. **Decisions** - Yellow bold
6. **Consequences** - Color-coded (green/red/white)

### Pacing

- **Investigation phase:** 3-5 minutes per case
- **Echo playback:** 30 seconds each, 4 echoes = 2 minutes
- **Decision making:** 1-2 minutes
- **Total per case:** 6-10 minutes
- **Full game:** 20-30 minutes

### Feedback Loops

**Immediate feedback:**
- Consequence text displays right away
- Relationship changes shown with +/- values
- Reputation bar updates visually

**Delayed feedback:**
- Character comments between cases
- Changed dialogue in later cases
- Ending reflects all choices

### Accessibility

- **Text-based:** No graphics requirements
- **Pace control:** Player presses ENTER to continue
- **Clear formatting:** Color-coded, structured output
- **Save state:** Could be added easily
- **Skip/Replay:** Restart option at end

## Balancing

### Reputation Balance

- Easy to maintain 40-60 range
- Requires deliberate choices to hit extremes
- Low reputation doesn't block gameplay
- High reputation provides confidence

### Relationship Balance

- Three characters with different values
- Impossible to please all simultaneously
- Encourages player to choose philosophy
- No "perfect" path exists

### Ending Distribution

Target percentages (playtesting goal):
- Truth Preserved: 30%
- Justice Rewritten: 40%
- System Collapse: 20%
- Neutral: 10%

Most players should get a clear ending.

## Replayability Features

1. **Multiple Solutions:** 4 options per case = 64 possible paths
2. **Different Endings:** 3 distinct endings + neutral
3. **Character Relationships:** See different dialogue
4. **Faction Outcomes:** Create different world states
5. **Meta-knowledge:** Second playthrough reveals hidden truths
6. **What-if scenarios:** Try opposite choices

## Extension Possibilities

### Additional Cases
- Template is easily reusable
- cases.json can be extended
- New characters can be added
- Existing relationships carry forward

### New Features
- Save/Load system
- Case statistics screen
- Character bios during game
- Echo replay option
- Decision history review

### Difficulty Modes
- **Detective Mode:** Current implementation
- **Hard Mode:** Lower reliability echoes, higher stakes
- **Story Mode:** Focus on narrative, minimal failure

## Learning Objectives Addressed

### Programming Concepts
- Object-oriented design (GameState, CaseHandler classes)
- State management
- Data-driven architecture
- Event handling
- Modular code structure

### Game Design Concepts
- Branching narratives
- Consequence systems
- Player agency
- Moral choice design
- Character relationship mechanics
- Multiple endings

### User Experience
- CLI interface design
- Information hierarchy
- Pacing and flow
- Feedback systems
- Player guidance

## Conclusion

Echo Protocol delivers a complete detective experience with:
- ✅ Core mechanic: Echo replay (innovative, thematic)
- ✅ 3 complete cases with 3-5 branches each
- ✅ Real human characters with personalities
- ✅ Branching narrative system
- ✅ Multiple endings based on choices
- ✅ Consequence system affecting relationships and world
- ✅ Replayability through different paths
- ✅ Professional polish and presentation

The game successfully explores themes of truth, justice, and power while providing engaging gameplay and meaningful choices.
