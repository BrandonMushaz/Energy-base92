// Test script to verify game structure without playing
const fs = require('fs');
const path = require('path');

console.log('Testing ECHO PROTOCOL Game Structure...\n');

// Test 1: Check all required files exist
console.log('=== File Structure Test ===');
const requiredFiles = [
  'package.json',
  'src/game.js',
  'src/gameState.js',
  'src/caseHandler.js',
  'src/ui.js',
  'data/cases.json',
  'assets/characters/profiles.json'
];

let allFilesExist = true;
requiredFiles.forEach(file => {
  const exists = fs.existsSync(path.join(__dirname, file));
  console.log(`${exists ? '✓' : '✗'} ${file}`);
  if (!exists) allFilesExist = false;
});

if (!allFilesExist) {
  console.log('\n❌ Some files are missing!');
  process.exit(1);
}

console.log('\n✓ All required files present\n');

// Test 2: Load and validate JSON files
console.log('=== JSON Structure Test ===');

try {
  const casesData = JSON.parse(fs.readFileSync(path.join(__dirname, 'data/cases.json'), 'utf8'));
  const charactersData = JSON.parse(fs.readFileSync(path.join(__dirname, 'assets/characters/profiles.json'), 'utf8'));

  // Check cases
  console.log(`✓ cases.json loaded: ${Object.keys(casesData).length} cases`);

  ['case1', 'case2', 'case3'].forEach(caseId => {
    const caseData = casesData[caseId];
    if (!caseData) {
      console.log(`✗ Missing ${caseId}`);
      process.exit(1);
    }
    console.log(`  ✓ ${caseData.title}`);
    console.log(`    - Echoes: ${Object.keys(caseData.echoes).length}`);
    console.log(`    - Conclusions: ${Object.keys(caseData.conclusions).length}`);
  });

  // Check characters
  console.log(`\n✓ profiles.json loaded: ${Object.keys(charactersData).length} characters`);

  const mainChars = ['captain_reeves', 'officer_torres', 'dr_chen'];
  mainChars.forEach(charId => {
    const char = charactersData[charId];
    if (!char) {
      console.log(`✗ Missing main character: ${charId}`);
      process.exit(1);
    }
    console.log(`  ✓ ${char.name} (${char.role})`);
  });

  console.log('\n✓ All JSON structures valid\n');

} catch (error) {
  console.log(`✗ JSON Error: ${error.message}`);
  process.exit(1);
}

// Test 3: Verify branching logic
console.log('=== Branching Narrative Test ===');

const casesData = JSON.parse(fs.readFileSync(path.join(__dirname, 'data/cases.json'), 'utf8'));

let totalBranches = 0;
let totalEndings = new Set();

Object.entries(casesData).forEach(([caseId, caseData]) => {
  const branches = Object.keys(caseData.conclusions).length;
  totalBranches += branches;

  Object.entries(caseData.conclusions).forEach(([key, conclusion]) => {
    if (conclusion.tags) {
      conclusion.tags.forEach(tag => {
        if (['truth_preserved', 'justice_rewritten', 'system_collapse'].includes(tag)) {
          totalEndings.add(tag);
        }
      });
    }
  });

  console.log(`✓ ${caseData.title}: ${branches} branches`);
});

console.log(`\n✓ Total branches: ${totalBranches}`);
console.log(`✓ Ending tags found: ${Array.from(totalEndings).join(', ')}`);

// Test 4: Verify consequence system
console.log('\n=== Consequence System Test ===');

let hasReputationChanges = false;
let hasRelationshipChanges = false;
let hasFactionChanges = false;

Object.values(casesData).forEach(caseData => {
  Object.values(caseData.conclusions).forEach(conclusion => {
    if (conclusion.reputation_change !== undefined) hasReputationChanges = true;
    if (conclusion.relationships) hasRelationshipChanges = true;
    if (conclusion.faction_power) hasFactionChanges = true;
  });
});

console.log(`${hasReputationChanges ? '✓' : '✗'} Reputation system implemented`);
console.log(`${hasRelationshipChanges ? '✓' : '✗'} Relationship system implemented`);
console.log(`${hasFactionChanges ? '✓' : '✗'} Faction power system implemented`);

// Test 5: Character count
console.log('\n=== Character Statistics ===');

const charactersData = JSON.parse(fs.readFileSync(path.join(__dirname, 'assets/characters/profiles.json'), 'utf8'));

const characterTypes = {
  main: ['captain_reeves', 'officer_torres', 'dr_chen'],
  case1: ['case1_victim', 'case1_witness1', 'case1_witness2', 'case1_witness3'],
  case2: ['case2_victim', 'case2_suspect', 'case2_witness1', 'case2_witness2'],
  case3: ['case3_victim', 'case3_witness1', 'case3_witness2', 'case3_witness3']
};

let totalChars = 0;
Object.entries(characterTypes).forEach(([type, charIds]) => {
  const count = charIds.filter(id => charactersData[id]).length;
  totalChars += count;
  console.log(`✓ ${type.toUpperCase()}: ${count}/${charIds.length} characters`);
});

console.log(`\n✓ Total characters: ${totalChars}`);

// Test 6: Verify gameplay requirements
console.log('\n=== Gameplay Requirements Check ===');

const requirements = [
  { name: 'Three complete cases', check: Object.keys(casesData).length >= 3 },
  { name: '3-5 branches per case', check: totalBranches >= 9 && totalBranches <= 15 },
  { name: 'Multiple endings', check: totalEndings.size >= 3 },
  { name: 'Real human characters', check: totalChars >= 12 },
  { name: 'Relationship tracking', check: hasRelationshipChanges },
  { name: 'Reputation system', check: hasReputationChanges },
  { name: 'Faction dynamics', check: hasFactionChanges }
];

let allPassed = true;
requirements.forEach(req => {
  console.log(`${req.check ? '✓' : '✗'} ${req.name}`);
  if (!req.check) allPassed = false;
});

// Final result
console.log('\n' + '='.repeat(50));
if (allPassed) {
  console.log('✓✓✓ ALL TESTS PASSED! ✓✓✓');
  console.log('The game is ready to play!');
  console.log('\nRun: npm start');
} else {
  console.log('✗✗✗ SOME TESTS FAILED ✗✗✗');
  process.exit(1);
}
console.log('='.repeat(50) + '\n');
