/**
 * specialRules.js
 * Definition of all rules used to modify to hit/wound/save probabilities.
 * No DOM, no Chart.js, no React — every export here is a plain function
 * of its arguments, imported directly by both App.jsx and combatMath.test.js.
 * There is exactly one copy of this logic in the whole project.
 */

// ---------- special rule definitions ----------
export const OFFENSIVE_SPECIAL_RULE_DEFINITIONS = [
  {
    id: 'armourbane',
    label: 'Armourbane',
    valueLabel: 'X',
    fixedValue: 1,
    optionSuffix: '', // a flat addition to the Hit roll value, not a dice threshold
    phaseApplicable: ['shooting_vehicle',],
    description: 'Armour Penetration Test inflict a Penetrating Hit instead of Glancing Hits.',
  },
  {
    id: 'breaching',
    label: 'Breaching',
    valueLabel: 'X',
    options: [2, 3, 4, 5, 6],
    defaultValue: 6,
    optionSuffix: '+', // this is a threshold value, — render "X+"
    phaseApplicable: ['shooting_infantry', 'assault_infantry'],
    description: 'A to-wound roll ≥ X sets the wound\'s AP to 2 for its save.',
  },
  {
    id: 'bypass',
    label: 'Bypass',
    valueLabel: 'X',
    options: [2, 3, 4, 5, 6],
    defaultValue: 6,
    optionSuffix: '+', // this is a threshold value, — render "X+"
    phaseApplicable: ['assault_infantry',],
    description: 'A to-wound roll ≥ X (before modifiers) ignores all saving throws and damage mitigation',
  },
  {
    id: 'criticalHit',
    label: 'Critical Hit',
    valueLabel: 'X',
    options: [2, 3, 4, 5, 6],
    defaultValue: 6,
    optionSuffix: '+', // this is a threshold value, — render "X+"
    phaseApplicable: ['shooting_infantry', 'assault_infantry'],
    description: 'A to-hit roll ≥ X (before modifiers) is a Critical Hit: the wound roll is treated as a 6, and that wound\'s Damage is increased by 1. Stacks with Shred.',
  },
  {
    id: 'deflagrate',
    label: 'Deflagrate',
    valueLabel: 'X',
    options: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    defaultValue: 5,
    optionSuffix: '', // this is a Strength value — render "X"
    phaseApplicable: ['shooting_infantry',],
    description: 'At the end of the attack, unsaved wounds from this weapon spawn an equal number of Strength X, AP \u2013, Damage 1 hits with no special rules, resolved against the same target.',
  },
  {
    id: 'imperialFists',
    label: 'Legiones Astartes: Imperial Fists',
    valueLabel: 'X',
    fixedValue: 1,
    traitsValid: ['auto', 'bolt'],
    optionSuffix: '', // a flat addition to the Hit roll value, not a dice threshold
    phaseApplicable: ['shooting_infantry',],
    description: 'Hit Tests made by Imperial Fists with Bolt or Auto weapons gain a +1.',
  },
  {
    id: 'melta',
    label: 'Melta',
    valueLabel: 'X',
    options: ['Melta Range', 'Not Melta Range'], // the first is the "on" state
    defaultValue: 'Melta Range',
    valueInput: 'toggle', // draw a click-to-flip button instead of a drop-down
    optionSuffix: '',
    phaseApplicable: ['shooting_vehicle'],
    description: 'If at least one Model in the targeted Vehicle Unit is within X of the firer, the attack has Armourbane and the Damage of its Penetrating Hits is doubled.',
  },
  {
    id: 'murderous',
    label: 'Murderous',
    valueLabel: 'X',
    options: [2, 3, 4, 5, 6],
    defaultValue: 6,
    optionSuffix: '+', // this is a threshold value, — render "X+"
    phaseApplicable: ['shooting_infantry',],
    description: 'A to-wound roll ≥ X (before modifiers) ignores the Eternal Warrior (X) special rule',
  },
  {
    id: 'ordnance',
    label: 'Ordnance',
    valueLabel: 'X',
    options: ['S', 'D', 'FP'], // the Characteristic that gains the x2 modifier ('AP' can be added later)
    defaultValue: 'S',
    optionSuffix: '',
    stateToggle: { options: ['Stationary', 'Moved'], defaultValue: 'Stationary' }, // options[0] is the "on" state
    phaseApplicable: ['shooting_vehicle'],
    description: 'If the firing unit remained stationary in its previous Movement Phase, Characteristic X gets a x2 modifier (AP becomes AP 2 instead).',
  },
  {
    id: 'poisoned',
    label: 'Poisoned',
    valueLabel: 'X',
    options: [2, 3, 4, 5, 6],
    defaultValue: 6,
    optionSuffix: '+', // this is a threshold value, — render "X+"
    phaseApplicable: ['shooting_infantry', 'assault_infantry'],
    description: 'Roll ≥ X auto-wounds.',
  },
  {
    id: 'rending',
    label: 'Rending',
    valueLabel: 'X',
    options: [2, 3, 4, 5, 6],
    defaultValue: 6,
    optionSuffix: '+', // this is a threshold value, — render "X+"
    phaseApplicable: ['shooting_infantry', 'assault_infantry'],
    description: 'Roll ≥ X auto-hits and auto-wounds (treated as a 6 to wound).',
  },
  {
    id: 'shock',
    label: 'Shock',
    valueLabel: 'X',
    options: ['Stunned', 'Pinned', 'Suppressed'],
    defaultValue: 'Stunned',
    optionSuffix: '', // X is a status name, not a threshold, so show "Stunned" not "Stunned+"
    phaseApplicable: ['shooting_vehicle'],
    description: 'Against a Vehicle or Walker: if any Hit Test for this weapon has an unmodified result of 5 or 6, the target gains Status X at the end of the attack. Never causes a Wound or Hull Point to be lost, and the hit still makes its Armour Penetration test.',
  },
  {
    id: 'shred',
    label: 'Shred',
    valueLabel: 'X',
    options: [2, 3, 4, 5, 6],
    defaultValue: 6,
    optionSuffix: '+', // this is a threshold value, — render "X+"
    phaseApplicable: ['shooting_infantry', 'assault_infantry'],
    description: 'A to-wound roll ≥ X, before modifiers, increases that wound\'s Damage by 1 if a wound is inflicted.',
  },
  // future rules go here, e.g.:
  // { id: 'specialrule', label: 'Special Rule', valueLabel: 'X', options: [4,5,6], phaseApplicable: [], defaultValue: 5 },
];

export const DEFENSIVE_SPECIAL_RULE_DEFINITIONS = [
  {
    id: 'eternalWarrior',
    label: 'Eternal Warrior',
    valueLabel: 'X',
    options: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    defaultValue: 1,
    optionSuffix: '', // a flat Damage reduction amount, not a dice threshold
    description: 'Reduces the Damage of each Unsaved Wound allocated to this model by X, to a minimum of 1.',
  },
  {
    id: 'ironHands',
    label: 'Legiones Astartes: Iron Hands',
    valueLabel: 'X',
    fixedValue: 1,
    optionSuffix: '', // a flat Damage reduction amount, not a dice threshold
    phaseApplicable: ['shooting_infantry',],
    description: 'Shooting Attacks targeting Iron Hands suffer a -1 Strength penalty.',
  },
  {
    id: 'salamanders',
    label: 'Legiones Astartes: Salamanders',
    valueLabel: 'X',
    fixedValue: 3,
    optionSuffix: '', // a flat Damage reduction amount, not a dice threshold
    phaseApplicable: ['shooting_infantry', 'assault_infantry'],
    description: 'Wound Tests made against Salamanders fail on the unmodified roll of 1 or 2.',
  },
  // future rules go here, e.g.:
  // { id: 'specialrule', label: 'Special Rule', valueLabel: 'X', options: [4,5,6], phaseApplicable: [], defaultValue: 5 },
];

export const TRAITS_DEFINITIONS = [
  {
    id: 'arc',
    label: 'Arc',
    valueLabel: 'X',
    phaseApplicable: ['shooting_infantry', 'assault_infantry'],
    description: 'Arc Trait.',
  },
  {
    id: 'assault',
    label: 'Assault',
    valueLabel: 'X',
    phaseApplicable: ['shooting_infantry',],
    description: 'Assault Trait.',
  },
  {
    id: 'auto',
    label: 'Auto',
    valueLabel: 'X',
    phaseApplicable: ['shooting_infantry',],
    description: 'Auto Trait.',
  },
  {
    id: 'bolt',
    label: 'Bolt',
    valueLabel: 'X',
    phaseApplicable: ['shooting_infantry',],
    description: 'Bolt Trait.',
  },
  {
    id: 'conversion',
    label: 'Conversion',
    valueLabel: 'X',
    phaseApplicable: ['shooting_infantry',],
    description: 'Conversion Trait.',
  },
  {
    id: 'disintegrator',
    label: 'Disintegrator',
    valueLabel: 'X',
    phaseApplicable: ['shooting_infantry',],
    description: 'Disintegrator Trait.',
  },
  {
    id: 'graviton',
    label: 'Graviton',
    valueLabel: 'X',
    phaseApplicable: ['shooting_infantry', 'assault_infantry'],
    description: 'Graviton Trait.',
  },
  {
    id: 'flame',
    label: 'Flame',
    valueLabel: 'X',
    phaseApplicable: ['shooting_infantry',],
    description: 'Flame Trait.',
  },
  {
    id: 'las',
    label: 'Las',
    valueLabel: 'X',
    phaseApplicable: ['shooting_infantry', 'assault_infantry'],
    description: 'Las Trait.',
  },
  {
    id: 'melta',
    label: 'Melta',
    valueLabel: 'X',
    phaseApplicable: ['shooting_infantry',],
    description: 'Melta Trait.',
  },
  {
    id: 'missile',
    label: 'Missile',
    valueLabel: 'X',
    phaseApplicable: ['shooting_infantry',],
    description: 'Missile Trait.',
  },
  {
    id: 'needle',
    label: 'Needle',
    valueLabel: 'X',
    phaseApplicable: ['shooting_infantry',],
    description: 'Needle Trait.',
  },
  {
    id: 'particle',
    label: 'Particle',
    valueLabel: 'X',
    phaseApplicable: ['shooting_infantry',],
    description: 'Particle Trait.',
  },
  {
    id: 'phosphex',
    label: 'Phosphex',
    valueLabel: 'X',
    phaseApplicable: ['shooting_infantry',],
    description: 'Phosphex Trait.',
  },
  {
    id: 'plasma',
    label: 'Plasma',
    valueLabel: 'X',
    phaseApplicable: ['shooting_infantry',],
    description: 'Plasma Trait.',
  },
  {
    id: 'rad',
    label: 'Rad',
    valueLabel: 'X',
    phaseApplicable: ['shooting_infantry',],
    description: 'Rad Trait.',
  },
  {
    id: 'sonic',
    label: 'Sonic',
    valueLabel: 'X',
    phaseApplicable: ['shooting_infantry',],
    description: 'Sonic Trait.',
  },
  {
    id: 'stasis',
    label: 'Stasis',
    valueLabel: 'X',
    phaseApplicable: ['shooting_infantry',],
    description: 'Stasis Trait.',
  },
  {
    id: 'strategic',
    label: 'Strategic',
    valueLabel: 'X',
    phaseApplicable: ['shooting_infantry',],
    description: 'Strategic Trait.',
  },
  {
    id: 'strike',
    label: 'Strike',
    valueLabel: 'X',
    phaseApplicable: ['assault_titan',],
    description: 'Strike Trait.',
  },
  {
    id: 'tactical',
    label: 'Tactical',
    valueLabel: 'X',
    phaseApplicable: ['shooting_infantry',],
    description: 'Tactical Trait.',
  },
  {
    id: 'volkite',
    label: 'Volkite',
    valueLabel: 'X',
    phaseApplicable: ['shooting_infantry',],
    description: 'Volkite Trait.',
  },
  // future rules go here, e.g.:
  // { id: 'specialrule', label: 'Special Rule', valueLabel: 'X', phaseApplicable: [],  description: 'Description of the trait'},
];
