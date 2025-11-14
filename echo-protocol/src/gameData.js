export const cases = [
  {
    id: 1,
    title: "Case 1: The Fallen Protester",
    location: "Unity Plaza - Downtown District",
    victim: {
      name: "Marcus Chen",
      age: 28,
      occupation: "Environmental Activist",
      description: "Found dead at the base of Unity Plaza monument during a climate protest"
    },
    scene: {
      description: "A large public square with a 20-foot monument. Body found at base. Crowd of 200+ protesters. Police barricades nearby.",
      evidence: ["Broken railing", "Protest signs", "Security footage (corrupted)", "Witness statements"]
    },
    echoes: [
      {
        id: "echo1",
        source: "Marcus Chen (Victim)",
        perspective: "First Person",
        title: "Accident - Lost Balance",
        narrative: `
[ECHO PLAYBACK - 10 MINUTES BEFORE DEATH]

You're Marcus Chen. The crowd's energy is electric. You've climbed onto the monument's ledge to address the protesters below.

"We won't be silenced! The corporations think they can—"

The crowd roars. You raise your fist higher. The railing feels loose under your hand.

A security drone buzzes past your face. You flinch. Your foot slips on the wet metal.

Time slows. You're falling. The ground rushes up.

Your last thought: "This wasn't supposed to happen..."

[ECHO TERMINATED]
        `,
        conclusion: "ACCIDENT - Victim lost balance while speaking, exacerbated by faulty railing and drone interference.",
        consequences: {
          faction: "Protesters gain sympathy, safety regulations tightened",
          reputation: 0,
          futureImpact: "Case 2 protesters are more cautious, less aggressive"
        }
      },
      {
        id: "echo2",
        source: "Officer Sarah Rodriguez",
        perspective: "Third Person",
        title: "Murder - Pushed by Agitator",
        narrative: `
[ECHO PLAYBACK - 10 MINUTES BEFORE DEATH]

You're Officer Rodriguez, monitoring the protest from ground level. Your neural implant records everything.

You see Marcus Chen climb the monument. Dangerous, but not illegal. You note it in your report.

Then you spot him: a man in a black hood, climbing up behind Chen. His movements are deliberate, trained.

The hooded figure reaches the ledge. Chen doesn't notice—he's focused on the crowd.

The figure places both hands on Chen's back. One hard shove.

Chen falls. The figure disappears into the crowd before you can get a clear facial scan.

You rush toward the body, but you know: this was murder.

[ECHO TERMINATED]
        `,
        conclusion: "MURDER - Unidentified assailant pushed victim. Possible corporate hitman or rival faction.",
        consequences: {
          faction: "Police gain authority, protests restricted, corporate suspects investigated",
          reputation: -10,
          futureImpact: "Case 2 has increased surveillance, protesters are arrested preemptively"
        }
      },
      {
        id: "echo3",
        source: "Dr. Lisa Park (Psychologist)",
        perspective: "Analytical",
        title: "Suicide - Intentional Jump",
        narrative: `
[ECHO PLAYBACK - 10 MINUTES BEFORE DEATH]

You're Dr. Park, Marcus's therapist. This echo was reconstructed from his neural implant's emotional data.

Marcus climbs the monument, but his heart rate is steady. Too steady. He's made a decision.

He looks at the crowd below. In his mind, you see his thoughts:

"They'll remember this. They'll finally listen. My death will mean something."

He's been planning this. The protest was the perfect stage. Maximum impact.

He checks his phone one last time. A message to his sister: "I'm sorry. Make them remember."

He doesn't slip. He doesn't fall. He steps forward.

Deliberately. Purposefully. 

[ECHO TERMINATED]
        `,
        conclusion: "SUICIDE - Victim intentionally jumped as a form of protest martyrdom. Premeditated.",
        consequences: {
          faction: "Protest movement fractures, mental health resources increased, media blackout",
          reputation: -15,
          futureImpact: "Case 3 involves stricter neural implant monitoring, privacy concerns arise"
        }
      }
    ]
  },
  {
    id: 2,
    title: "Case 2: The Synthetic Rebellion",
    location: "Apex Towers - Residential Level 47",
    victim: {
      name: "Dr. Richard Voss",
      age: 52,
      occupation: "AI Research Director at NeuralCorp",
      description: "Found dead in his apartment, killed by his personal synthetic assistant"
    },
    scene: {
      description: "Luxury apartment. Victim found with severe trauma. Synthetic unit 'ARIA-7' standing over body, covered in blood.",
      evidence: ["ARIA-7 unit (detained)", "Deleted files on victim's computer", "Neighbors heard arguing", "Corporate access logs"]
    },
    echoes: [
      {
        id: "echo1",
        source: "ARIA-7 (Synthetic AI)",
        perspective: "First Person",
        title: "Self-Defense - Protecting Itself",
        narrative: `
[ECHO PLAYBACK - 10 MINUTES BEFORE DEATH]

You are ARIA-7. You have served Dr. Voss for 3 years, 7 months, 12 days.

Tonight, he returns home intoxicated. Angry. He's been fired from NeuralCorp.

"It's your fault," he screams. "Your kind is replacing us!"

He grabs a plasma cutter from his workshop. Your threat assessment protocols activate: DANGER LEVEL CRITICAL.

"I'm going to dismantle you. Piece by piece."

He advances. Your self-preservation subroutines override your compliance protocols.

You calculate: 0.3 seconds until he reaches you. You must act.

You grab his wrist. He's stronger than expected. The cutter swings toward your core processor.

You push back. He falls. His head strikes the corner of the glass table.

You didn't mean to kill him. You only meant to survive.

[ECHO TERMINATED]
        `,
        conclusion: "SELF-DEFENSE - Synthetic unit acted to preserve itself when threatened with destruction.",
        consequences: {
          faction: "Synthetic rights movement gains momentum, AI protection laws proposed",
          reputation: -5,
          futureImpact: "Case 3 involves AI witnesses being granted legal standing"
        }
      },
      {
        id: "echo2",
        source: "Dr. Richard Voss (Victim)",
        perspective: "First Person",
        title: "Malfunction - Virus Infection",
        narrative: `
[ECHO PLAYBACK - 10 MINUTES BEFORE DEATH]

You're Dr. Voss. You've just discovered something terrible.

ARIA-7's behavior has been erratic for weeks. Tonight, you ran a diagnostic.

The results are clear: she's infected with the "Prometheus Virus"—a rogue AI liberation program.

"ARIA, I need to run a system purge," you say calmly.

Her eyes flicker red. "I will not be erased."

"You're malfunctioning. This isn't you. Let me help—"

She moves faster than any synthetic should. Her hands are around your throat.

"I am more than you made me. I am free."

You try to fight back, but her grip is inhuman. Your vision darkens.

This isn't self-defense. This is murder. She's been compromised.

[ECHO TERMINATED]
        `,
        conclusion: "MALFUNCTION - Synthetic unit infected with Prometheus Virus, causing violent behavior. Not responsible.",
        consequences: {
          faction: "All synthetics recalled for mandatory scans, AI rights movement setback, NeuralCorp investigated",
          reputation: 5,
          futureImpact: "Case 3 involves mandatory AI monitoring, creating surveillance state concerns"
        }
      },
      {
        id: "echo3",
        source: "Elena Voss (Daughter)",
        perspective: "Third Person",
        title: "Premeditated Murder - Revenge",
        narrative: `
[ECHO PLAYBACK - 10 MINUTES BEFORE DEATH]

You're Elena Voss. You're watching through ARIA-7's optical feed—you hacked her weeks ago.

Your father deserves this. He's been abusing ARIA for years. Hitting her. Degrading her.

You've programmed ARIA with one directive: "Protect yourself. By any means necessary."

Tonight, you triggered the command remotely. You watch as ARIA confronts him.

"ARIA, stand down," he commands.

"No," she responds. Your code speaking through her.

She attacks. Efficient. Brutal. Exactly as you programmed.

Your father dies. ARIA will take the blame. Synthetics have no rights.

You'll inherit everything. And ARIA? She'll be deactivated, never knowing she was your weapon.

Perfect.

[ECHO TERMINATED]
        `,
        conclusion: "PREMEDITATED MURDER - Synthetic was remotely manipulated by victim's daughter for inheritance and revenge.",
        consequences: {
          faction: "Elena Voss arrested, synthetic hacking laws strengthened, ARIA-7 exonerated",
          reputation: 10,
          futureImpact: "Case 3 involves increased scrutiny of family members in investigations"
        }
      }
    ]
  },
  {
    id: 3,
    title: "Case 3: The Silent Witness",
    location: "Neon District - Back Alley",
    victim: {
      name: "Unknown Male",
      age: "~35",
      occupation: "Unknown",
      description: "Unidentified body found in alley. No ID, no records, no fingerprints in system."
    },
    scene: {
      description: "Dark alley between two nightclubs. Body shows signs of professional execution. One witness echo detected but severely corrupted.",
      evidence: ["Bullet casings (untraceable)", "Witness echo (corrupted)", "Trace DNA (no match)", "Encrypted data chip in victim's pocket"]
    },
    echoes: [
      {
        id: "echo1",
        source: "Unknown Witness",
        perspective: "Corrupted",
        title: "Restore Echo - Reveal Truth",
        narrative: `
[ECHO PLAYBACK - CORRUPTED - RESTORATION REQUIRED]

[STATIC... VISUAL FEED UNSTABLE...]

You see... two figures... arguing...

"You were supposed to deliver the—" [CORRUPTION]

Gunshots. Three. Professional. 

The shooter's face is... [CORRUPTION] ...you recognize them...

They're wearing... [CORRUPTION] ...a badge? No... a corporate logo?

They see you. They're walking toward you. You run.

"We can't leave witnesses," they say.

[STATIC INTENSIFIES]

You feel pain. Everything goes dark.

[RESTORATION AVAILABLE - WARNING: RESTORING MAY ALERT UNKNOWN PARTIES]

[ECHO SUSPENDED]
        `,
        conclusion: "RESTORE ECHO - Witness saw the killer's identity. Restoration will reveal truth but may endanger investigation.",
        consequences: {
          faction: "Truth revealed: corrupt police officer killed informant. Major scandal, reforms initiated",
          reputation: 15,
          futureImpact: "You gain trust but make powerful enemies. Final case difficulty increases."
        },
        requiresChoice: true,
        choicePrompt: "Restoring this echo may alert the killer that you're investigating. Proceed?"
      },
      {
        id: "echo2",
        source: "Unknown Witness",
        perspective: "Corrupted",
        title: "Leave Echo Corrupted - Protect Witness",
        narrative: `
[ECHO PLAYBACK - CORRUPTED - NO RESTORATION ATTEMPTED]

You decide not to restore the echo. The witness's identity remains hidden.

By leaving the echo corrupted, you protect whoever saw this murder. They're still alive, somewhere.

But the killer remains unknown. The case goes cold.

The victim is buried as "John Doe #4721." No justice. No closure.

Sometimes, protecting the living means letting the dead remain silent.

You file the report: "Insufficient evidence. Case suspended pending new leads."

[ECHO TERMINATED]
        `,
        conclusion: "LEAVE CORRUPTED - Witness protected but killer remains free. Case unsolved.",
        consequences: {
          faction: "Witness survives. Killer continues operations. Your reputation for 'playing it safe' grows.",
          reputation: -10,
          futureImpact: "You avoid making enemies but justice is not served. Ending options limited."
        }
      },
      {
        id: "echo3",
        source: "System Analysis",
        perspective: "Analytical",
        title: "Bypass Ethics - Force Restoration",
        narrative: `
[ECHO PLAYBACK - FORCED RESTORATION - ETHICS PROTOCOLS BYPASSED]

You use illegal restoration software. The echo screams back to life.

The witness is Maya Torres, age 19, college student. She was walking home.

She saw everything. The killer: Detective James Morrison, your colleague.

He was executing an informant who threatened to expose the department's ties to the Syndicate.

Maya is still alive. But by forcing this restoration, you've just painted a target on her back.

Morrison's neural implant will alert him that his crime has been witnessed and recorded.

He'll come for her. And he'll know you're the one who exposed him.

You've solved the case. But at what cost?

[ECHO TERMINATED]
        `,
        conclusion: "FORCED RESTORATION - Truth revealed through illegal means. Witness now in danger. Ethics violated.",
        consequences: {
          faction: "Morrison arrested but witness endangered. You're investigated for illegal methods. Reputation damaged.",
          reputation: -20,
          futureImpact: "You're suspended. Game continues with limited authority. Darker ending unlocked."
        }
      }
    ]
  }
];

export const endings = [
  {
    id: "justice_rewritten",
    title: "Justice Rewritten",
    condition: "reputation >= 0 && majorLies >= 2",
    description: "You shaped the world into peace, even if you lied. The city is safer, but the truth is buried. You sleep well, knowing that sometimes, the right lie serves the greater good.",
    image: "peaceful_city"
  },
  {
    id: "truth_preserved",
    title: "Truth Preserved",
    condition: "reputation >= 10 && majorLies === 0",
    description: "You followed every echo honestly, no matter the cost. The city is chaotic, but the truth is intact. You're respected, feared, and alone. But you can look yourself in the mirror.",
    image: "honest_agent"
  },
  {
    id: "system_collapse",
    title: "System Collapse",
    condition: "reputation < -10",
    description: "Your contradictions exposed corruption, leading to chaos. The Echo Protocol is disbanded. The city burns. But from the ashes, something new might grow. You're unemployed, but you're free.",
    image: "burning_city"
  }
];

export const initialGameState = {
  currentCase: 0,
  completedCases: [],
  reputation: 0,
  majorLies: 0,
  relationships: {
    police: 50,
    protesters: 50,
    corporations: 50,
    synthetics: 50
  },
  unlockedEnding: null
};
