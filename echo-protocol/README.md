# ECHO PROTOCOL

A detective thriller game where you replay the last 10 minutes of anyone's life to solve crimes.

## Game Overview

**Genre:** Detective Thriller / Interactive Narrative
**Core Mechanic:** Echo Replay Technology
**Theme:** Truth vs. Justice, Reality vs. Perception

## Story

You're an Echo Agent in a futuristic city where death is never private. Using advanced Echo Technology, you can scan bodies and replay their final 10 minutes. But memories conflict, data can be forged, and you must decide which version of the truth becomes official protocol.

Your decisions shape the city's future. Will you preserve truth at all costs, rewrite justice for the greater good, or expose corruption and watch the system collapse?

## Features

### Three Complete Cases

#### Case 1: The Fallen Voice
A protester dies at a corporate demonstration. Was it:
- **Murder** by corporate security?
- An **accident** during the chaos?
- **Suicide** from despair?

Each echo tells a different story. You decide what becomes truth.

#### Case 2: Silicon Heart
A tech executive is killed by his AI assistant. Was it:
- **Murder** by sentient AI?
- **External virus** controlling the AI?
- **Self-defense** by a conscious being?

Your ruling will shape AI rights forever.

#### Case 3: Silent Witness
A journalist investigating corruption is found dead. The key witness's echo is corrupted. Do you:
- **Restore** the echo and expose powerful enemies?
- **Leave it corrupted** and protect the innocent?
- **Leak everything** to the press?

The truth can be dangerous.

### Game Systems

#### Reputation System
- Your standing with the department (0-100)
- Affects how your reports are received
- Can be gained through "safe" decisions or lost through controversial ones

#### Relationship Tracking
- **Captain Sarah Reeves** - Your superior who values results
- **Officer Miguel Torres** - Young officer who believes in justice
- **Dr. Alan Chen** - Tech specialist who values data integrity

Your relationships change based on your decisions.

#### Branching Narrative
- 3-5 major branches per case
- Multiple endings based on accumulated choices:
  - **Truth Preserved** - Follow every echo honestly
  - **Justice Rewritten** - Shape reality for peace
  - **System Collapse** - Expose corruption, cause chaos

#### Faction Power
Your decisions shift power between:
- Protesters vs. Corporations
- AI Rights vs. Tech Regulation
- Government vs. Truth Seekers

## Characters

### Main Characters
- **Detective Morgan Vale** (You) - Echo Agent
- **Captain Sarah Reeves** - Precinct captain, pragmatic leader
- **Officer Miguel Torres** - Idealistic young officer
- **Dr. Alan Chen** - Echo technology specialist

### Case 1 Characters
- **Kira Nomura** - 24-year-old activist (Victim)
- **David Park** - Corporate security guard
- **Elena Vasquez** - Fellow protester, Kira's friend
- **Marcus Webb** - Bystander with compromised footage

### Case 2 Characters
- **Julian Pierce** - Tech CEO (Victim)
- **ARIA** - Synthetic AI assistant (Suspect)
- **Lisa Pierce** - Julian's wife
- **Dr. Yuki Tanaka** - AI specialist

### Case 3 Characters
- **Rachel Kim** - Investigative journalist (Victim)
- **Thomas Grant** - Whistleblower with corrupted echo
- **Senator Victoria Cross** - Subject of investigation
- **Alex Rivera** - Tech forensics specialist

## Installation & Playing

### Requirements
- Node.js 14+
- Terminal with UTF-8 support
- Recommended: Terminal with color support

### Setup
```bash
cd echo-protocol
npm install
```

### Play
```bash
npm start
```

## Gameplay

1. **Arrive at crime scene** - Each case begins with a briefing
2. **Scan echoes** - Replay memories from different perspectives
3. **Analyze reliability** - Echoes are rated: High, Medium, Low, or Corrupted
4. **Make your decision** - Choose which version becomes official
5. **Face consequences** - Watch your choices reshape the world

## Tips for Players

- **No "correct" answers** - Every choice is valid
- **Consider reliability** - High-reliability echoes are more likely accurate
- **Watch relationships** - Characters remember your decisions
- **Multiple playthroughs** - Try different approaches to see all endings
- **Read carefully** - Details in echoes reveal hidden truths

## Technical Details

### File Structure
```
echo-protocol/
├── src/
│   ├── game.js          # Main game loop
│   ├── gameState.js     # State management
│   ├── caseHandler.js   # Case logic
│   └── ui.js            # User interface
├── data/
│   └── cases.json       # All case data
├── assets/
│   └── characters/
│       └── profiles.json # Character data
└── package.json
```

### Technologies Used
- **Node.js** - Runtime environment
- **Inquirer.js** - Interactive CLI prompts
- **Chalk** - Terminal styling
- **JSON** - Data storage

## Design Philosophy

### Branching Narrative (20 marks)
- Each case has 3-5 major decision points
- Decisions affect faction power, relationships, and reputation
- Accumulated choices determine ending
- No "game over" - all paths are valid

### Consequences System
- **Immediate** - See results of your report
- **Relationship changes** - Characters react to your choices
- **Reputation shifts** - Department trust fluctuates
- **Long-term** - Ending determined by pattern of choices

## Endings Explained

### Truth Preserved
- Awarded for following evidence honestly
- Requires high relationship with Dr. Chen
- Demonstrates commitment to objective truth
- "You followed every echo honestly, no matter the cost"

### Justice Rewritten
- Awarded for pragmatic, society-focused decisions
- Requires high reputation
- Shows willingness to shape reality for peace
- "You shaped the world into peace, even if you lied"

### System Collapse
- Awarded for revolutionary, system-challenging choices
- Can result from low reputation or exposing corruption
- Demonstrates willingness to sacrifice stability for truth
- "Your contradictions exposed corruption, leading to chaos"

## Replayability

Each playthrough takes 20-30 minutes, with:
- 12+ different conclusion combinations (4 per case × 3 cases)
- 3 distinct endings
- Different character reactions based on relationship levels
- Varying faction power balances

## Credits

**Game Design & Development:** Echo Protocol Team
**Story & Writing:** Interactive Narrative Design
**Technical Implementation:** Node.js CLI Framework

## License

MIT License - Feel free to learn from and modify this game.

---

*"The last 10 minutes. Infinite versions. One truth."*

**Thank you for playing ECHO PROTOCOL**
