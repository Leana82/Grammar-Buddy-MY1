
import { NPC, Level, Question } from './types';

export const NPCS: Record<string, NPC> = {
  navigator: {
    name: 'Captain Comma',
    role: 'Navigator',
    color: 'bg-emerald-400',
    greet: "Ready to chart a course through the Article Nebula?",
    success: "Trajectory stable! Great work, Ranger.",
    fail: "Warning! We've drifted off course. Check the manual."
  },
  engineer: {
    name: 'Byte',
    role: 'Engineer',
    color: 'bg-blue-400',
    greet: "Engines need tuning. Let's fix these sentence structures.",
    success: "System stabilized. Pure efficiency!",
    fail: "Hardware glitch detected. We need to rethink that fix."
  },
  archivist: {
    name: 'Noun Nova',
    role: 'Archivist',
    color: 'bg-purple-400',
    greet: "Welcome to the Moon Vault. Every article matters here.",
    success: "Archive updated! Your knowledge is growing.",
    fail: "That's not in the records. Try another approach."
  },
  timekeeper: {
    name: 'Tense Torque',
    role: 'Timekeeper',
    color: 'bg-amber-400',
    greet: "Time is slipping! We must align our tenses.",
    success: "The timeline is restored. Perfect timing!",
    fail: "Temporal shift! Past, present, or future? Choose carefully."
  },
  security: {
    name: 'SVA Sentinel',
    role: 'Security',
    color: 'bg-red-400',
    greet: "Access Denied! Match your subjects and verbs to pass.",
    success: "Identity confirmed. Subject and Verb are in sync.",
    fail: "Security breach! The subject doesn't agree with that verb."
  }
};

export const LEVELS: Level[] = [
  { id: 1, name: 'Earth Orbit', description: 'Mastering Articles & Nouns', relic: 'The Galactic Verb', relicImage: '💠', requiredXP: 0 },
  { id: 2, name: 'Asteroid Belt', description: 'Subject-Verb Agreement Drills', relic: 'The Pronoun Crystal', relicImage: '💎', requiredXP: 100 },
  { id: 3, name: 'Moon Base', description: 'Temporal Tense Calibration', relic: 'The Tense Sphere', relicImage: '🔮', requiredXP: 250 },
  { id: 4, name: 'Outer Ring', description: 'Modifiers & Connectors', relic: 'The Conjuncta Key', relicImage: '🔑', requiredXP: 450 },
  { id: 5, name: 'The Void ship', description: 'Final Boss: Grammar Saboteur', relic: 'The Master Relic', relicImage: '🌟', requiredXP: 700 }
];

export const QUESTION_BANK: Question[] = [
  // LEVEL 1: Articles
  {
    id: 'l1-1', type: 'MCQ', topic: 'articles', 
    prompt: "I saw ___ elephant at the National Zoo yesterday.",
    options: ["a", "an", "the", "no article"],
    answer: "an",
    ruleCard: "Use 'an' before words starting with vowel sounds (a, e, i, o, u).",
    hint: "Think about the first letter of 'elephant'."
  },
  {
    id: 'l1-2', type: 'FIXIT', topic: 'articles',
    prompt: "A sun is very hot today.",
    answer: "The sun is very hot today.",
    ruleCard: "Use 'the' for unique things or celestial bodies.",
    hint: "Is there more than one sun in our sky?"
  },
  // LEVEL 2: SVA
  {
    id: 'l2-1', type: 'MCQ', topic: 'sva',
    prompt: "Ahmad and his friends ___ playing football now.",
    options: ["is", "are", "was", "were"],
    answer: "are",
    ruleCard: "Plural subjects (Ahmad and his friends) take a plural verb (are).",
    hint: "How many people are there?"
  },
  {
    id: 'l2-2', type: 'FIXIT', topic: 'sva',
    prompt: "Every student have to bring a water bottle.",
    answer: "Every student has to bring a water bottle.",
    ruleCard: "'Every' is followed by a singular noun and a singular verb.",
    hint: "Treat 'Every student' as one group/entity."
  },
  // LEVEL 3: Tenses
  {
    id: 'l3-1', type: 'MCQ', topic: 'tenses',
    prompt: "Sarah ___ to the market every Saturday morning.",
    options: ["go", "goes", "gone", "is going"],
    answer: "goes",
    ruleCard: "Present Simple is used for habits/routines. Singular subject needs 's/es'.",
    hint: "It happens 'every Saturday'."
  },
  {
    id: 'l3-2', type: 'WORDFORGE', topic: 'tenses',
    prompt: "Reorder: [yesterday / My / homework / finished / I]",
    answer: "I finished my homework yesterday",
    ruleCard: "Past Simple order: Subject + Verb(ed) + Object + Time.",
    hint: "Start with the person who did the action."
  },
  // BOSS
  {
    id: 'boss-1', type: 'BOSS', topic: 'mixed',
    prompt: "IDENTIFY THE ERROR: 'Either the captain or the crew members is responsible for the glitch.'",
    options: ["Either", "the captain", "is", "for the glitch"],
    answer: "is",
    ruleCard: "When using 'Either/Or', the verb matches the closer subject (crew members = are).",
    hint: "Look at the subject closest to the verb."
  }
];
