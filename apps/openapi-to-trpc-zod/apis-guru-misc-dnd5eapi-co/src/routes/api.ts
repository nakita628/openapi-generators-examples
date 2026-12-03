import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  APIReferenceListSchema,
  AbilityScoreSchema,
  AlignmentSchema,
  BackgroundSchema,
  ClassLevelSchema,
  ClassSchema,
  ConditionSchema,
  DamageTypeSchema,
  EquipmentCategorySchema,
  EquipmentSchema,
  FeatSchema,
  FeatureSchema,
  LanguageSchema,
  MagicItemSchema,
  MagicSchoolSchema,
  MonsterSchema,
  MulticlassingSchema,
  ProficiencySchema,
  RaceSchema,
  RuleSchema,
  RuleSectionSchema,
  SkillSchema,
  SpellSchema,
  SpellcastingSchema,
  SubclassLevelResourceSchema,
  SubclassLevelSchema,
  SubclassSchema,
  SubraceSchema,
  TraitSchema,
  WeaponPropertySchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApi: t.procedure.output(z.record(z.string(), z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAbilityScoresIndex: t.procedure
    .input(
      z.object({
        index: z.enum(['cha', 'con', 'dex', 'int', 'str', 'wis']).meta({ examples: ['cha'] }),
      }),
    )
    .output(AbilityScoreSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlignmentsIndex: t.procedure
    .input(
      z.object({
        index: z
          .enum([
            'chaotic-neutral',
            'chaotic-evil',
            'chaotic-good',
            'lawful-neutral',
            'lawful-evil',
            'lawful-good',
            'neutral',
            'neutral-evil',
            'neutral-good',
          ])
          .meta({ examples: ['chaotic-neutral'] }),
      }),
    )
    .output(AlignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBackgroundsIndex: t.procedure
    .input(z.object({ index: z.literal('acolyte').meta({ examples: ['acolyte'] }) }))
    .output(BackgroundSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClassesIndex: t.procedure
    .input(
      z.object({
        index: z
          .enum([
            'barbarian',
            'bard',
            'cleric',
            'druid',
            'fighter',
            'monk',
            'paladin',
            'ranger',
            'rogue',
            'sorcerer',
            'warlock',
            'wizard',
          ])
          .meta({ examples: ['paladin'] }),
      }),
    )
    .output(ClassSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClassesIndexFeatures: t.procedure
    .input(
      z.object({
        index: z
          .enum([
            'barbarian',
            'bard',
            'cleric',
            'druid',
            'fighter',
            'monk',
            'paladin',
            'ranger',
            'rogue',
            'sorcerer',
            'warlock',
            'wizard',
          ])
          .meta({ examples: ['paladin'] }),
      }),
    )
    .output(APIReferenceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClassesIndexLevels: t.procedure
    .input(
      z.object({
        index: z
          .enum([
            'barbarian',
            'bard',
            'cleric',
            'druid',
            'fighter',
            'monk',
            'paladin',
            'ranger',
            'rogue',
            'sorcerer',
            'warlock',
            'wizard',
          ])
          .meta({ examples: ['paladin'] }),
        subclass: z.string().exactOptional(),
      }),
    )
    .output(z.array(ClassLevelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClassesIndexLevelsClassLevel: t.procedure
    .input(
      z.object({
        index: z
          .enum([
            'barbarian',
            'bard',
            'cleric',
            'druid',
            'fighter',
            'monk',
            'paladin',
            'ranger',
            'rogue',
            'sorcerer',
            'warlock',
            'wizard',
          ])
          .meta({ examples: ['paladin'] }),
        class_level: z
          .number()
          .min(0)
          .max(20)
          .meta({ examples: [3] }),
      }),
    )
    .output(ClassLevelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClassesIndexLevelsClassLevelFeatures: t.procedure
    .input(
      z.object({
        index: z
          .enum([
            'barbarian',
            'bard',
            'cleric',
            'druid',
            'fighter',
            'monk',
            'paladin',
            'ranger',
            'rogue',
            'sorcerer',
            'warlock',
            'wizard',
          ])
          .meta({ examples: ['paladin'] }),
        class_level: z
          .number()
          .min(0)
          .max(20)
          .meta({ examples: [3] }),
      }),
    )
    .output(APIReferenceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClassesIndexLevelsSpellLevelSpells: t.procedure
    .input(
      z.object({
        index: z
          .enum([
            'barbarian',
            'bard',
            'cleric',
            'druid',
            'fighter',
            'monk',
            'paladin',
            'ranger',
            'rogue',
            'sorcerer',
            'warlock',
            'wizard',
          ])
          .meta({ examples: ['paladin'] }),
        spell_level: z
          .number()
          .min(1)
          .max(9)
          .meta({ examples: [4] }),
      }),
    )
    .output(APIReferenceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClassesIndexMultiClassing: t.procedure
    .input(
      z.object({
        index: z
          .enum([
            'barbarian',
            'bard',
            'cleric',
            'druid',
            'fighter',
            'monk',
            'paladin',
            'ranger',
            'rogue',
            'sorcerer',
            'warlock',
            'wizard',
          ])
          .meta({ examples: ['paladin'] }),
      }),
    )
    .output(MulticlassingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClassesIndexProficiencies: t.procedure
    .input(
      z.object({
        index: z
          .enum([
            'barbarian',
            'bard',
            'cleric',
            'druid',
            'fighter',
            'monk',
            'paladin',
            'ranger',
            'rogue',
            'sorcerer',
            'warlock',
            'wizard',
          ])
          .meta({ examples: ['paladin'] }),
      }),
    )
    .output(APIReferenceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClassesIndexSpellcasting: t.procedure
    .input(
      z.object({
        index: z
          .enum([
            'barbarian',
            'bard',
            'cleric',
            'druid',
            'fighter',
            'monk',
            'paladin',
            'ranger',
            'rogue',
            'sorcerer',
            'warlock',
            'wizard',
          ])
          .meta({ examples: ['paladin'] }),
      }),
    )
    .output(SpellcastingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClassesIndexSpells: t.procedure
    .input(
      z.object({
        index: z
          .enum([
            'barbarian',
            'bard',
            'cleric',
            'druid',
            'fighter',
            'monk',
            'paladin',
            'ranger',
            'rogue',
            'sorcerer',
            'warlock',
            'wizard',
          ])
          .meta({ examples: ['paladin'] }),
      }),
    )
    .output(APIReferenceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClassesIndexSubclasses: t.procedure
    .input(
      z.object({
        index: z
          .enum([
            'barbarian',
            'bard',
            'cleric',
            'druid',
            'fighter',
            'monk',
            'paladin',
            'ranger',
            'rogue',
            'sorcerer',
            'warlock',
            'wizard',
          ])
          .meta({ examples: ['paladin'] }),
      }),
    )
    .output(APIReferenceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiConditionsIndex: t.procedure
    .input(
      z.object({
        index: z
          .enum([
            'blinded',
            'charmed',
            'deafened',
            'exhaustion',
            'frightened',
            'grappled',
            'incapacitated',
            'invisible',
            'paralyzed',
            'petrified',
            'poisoned',
            'prone',
            'restrained',
            'stunned',
            'unconscious',
          ])
          .meta({ examples: ['blinded'] }),
      }),
    )
    .output(ConditionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDamageTypesIndex: t.procedure
    .input(
      z.object({
        index: z
          .enum([
            'acid',
            'bludgeoning',
            'cold',
            'fire',
            'force',
            'lightning',
            'necrotic',
            'piercing',
            'poison',
            'psychic',
            'radiant',
            'slashing',
            'thunder',
          ])
          .meta({ examples: ['acid'] }),
      }),
    )
    .output(DamageTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEquipmentCategoriesIndex: t.procedure
    .input(z.object({ index: z.string() }))
    .output(EquipmentCategorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEquipmentIndex: t.procedure
    .input(z.object({ index: z.string().meta({ examples: ['club'] }) }))
    .output(EquipmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFeatsIndex: t.procedure
    .input(z.object({ index: z.literal('grappler') }))
    .output(FeatSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFeaturesIndex: t.procedure
    .input(z.object({ index: z.string() }))
    .output(FeatureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLanguagesIndex: t.procedure
    .input(
      z.object({
        index: z
          .enum([
            'abyssal',
            'celestial',
            'common',
            'deep-speech',
            'draconic',
            'dwarvish',
            'elvish',
            'giant',
            'gnomish',
            'goblin',
            'halfling',
            'infernal',
            'orc',
            'primordial',
            'sylvan',
            'undercommon',
          ])
          .meta({ examples: ['abyssal'] }),
      }),
    )
    .output(LanguageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMagicItemsIndex: t.procedure
    .input(z.object({ index: z.string() }))
    .output(MagicItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMagicSchoolsIndex: t.procedure
    .input(
      z.object({
        index: z
          .enum([
            'abjuration',
            'conjuration',
            'divination',
            'enchantment',
            'evocation',
            'illusion',
            'necromancy',
            'transmutation',
          ])
          .meta({ examples: ['abjuration'] }),
      }),
    )
    .output(MagicSchoolSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMonsters: t.procedure
    .input(z.object({ challenge_rating: z.array(z.number()).exactOptional() }))
    .output(APIReferenceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMonstersIndex: t.procedure
    .input(z.object({ index: z.string().meta({ examples: ['aboleth'] }) }))
    .output(MonsterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProficienciesIndex: t.procedure
    .input(z.object({ index: z.string().meta({ examples: ['medium-armor'] }) }))
    .output(ProficiencySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRacesIndex: t.procedure
    .input(
      z.object({
        index: z
          .enum([
            'dragonborn',
            'dwarf',
            'elf',
            'gnome',
            'half-elf',
            'half-orc',
            'halfling',
            'human',
            'tiefling',
          ])
          .meta({ examples: ['elf'] }),
      }),
    )
    .output(RaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRacesIndexProficiencies: t.procedure
    .input(
      z.object({
        index: z
          .enum([
            'dragonborn',
            'dwarf',
            'elf',
            'gnome',
            'half-elf',
            'half-orc',
            'halfling',
            'human',
            'tiefling',
          ])
          .meta({ examples: ['elf'] }),
      }),
    )
    .output(APIReferenceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRacesIndexSubraces: t.procedure
    .input(
      z.object({
        index: z
          .enum([
            'dragonborn',
            'dwarf',
            'elf',
            'gnome',
            'half-elf',
            'half-orc',
            'halfling',
            'human',
            'tiefling',
          ])
          .meta({ examples: ['elf'] }),
      }),
    )
    .output(APIReferenceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRacesIndexTraits: t.procedure
    .input(
      z.object({
        index: z
          .enum([
            'dragonborn',
            'dwarf',
            'elf',
            'gnome',
            'half-elf',
            'half-orc',
            'halfling',
            'human',
            'tiefling',
          ])
          .meta({ examples: ['elf'] }),
      }),
    )
    .output(APIReferenceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRuleSectionsIndex: t.procedure
    .input(
      z.object({
        index: z
          .enum([
            'ability-checks',
            'ability-scores-and-modifiers',
            'actions-in-combat',
            'advantage-and-disadvantage',
            'between-adventures',
            'casting-a-spell',
            'cover',
            'damage-and-healing',
            'diseases',
            'fantasy-historical-pantheons',
            'madness',
            'making-an-attack',
            'mounted-combat',
            'movement',
            'movement-and-position',
            'objects',
            'poisons',
            'proficiency-bonus',
            'resting',
            'saving-throws',
            'sentient-magic-items',
            'standard-exchange-rates',
            'the-environment',
            'the-order-of-combat',
            'the-planes-of-existence',
            'time',
            'traps',
            'underwater-combat',
            'using-each-ability',
            'what-is-a-spell',
          ])
          .meta({ examples: ['traps'] }),
      }),
    )
    .output(RuleSectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRulesIndex: t.procedure
    .input(
      z.object({
        index: z
          .enum([
            'adventuring',
            'appendix',
            'combat',
            'equipment',
            'spellcasting',
            'using-ability-scores',
          ])
          .meta({ examples: ['adventuring'] }),
      }),
    )
    .output(RuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSkillsIndex: t.procedure
    .input(
      z.object({
        index: z
          .enum([
            'acrobatics',
            'animal-handling',
            'arcana',
            'athletics',
            'deception',
            'history',
            'insight',
            'intimidation',
            'investigation',
            'medicine',
            'nature',
            'perception',
            'performance',
            'persuasion',
            'religion',
            'sleight-of-hand',
            'stealth',
            'survival',
          ])
          .meta({ examples: ['nature'] }),
      }),
    )
    .output(SkillSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSpells: t.procedure
    .input(
      z.object({
        level: z.array(z.int()).exactOptional(),
        school: z.array(z.string()).exactOptional(),
      }),
    )
    .output(APIReferenceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSpellsIndex: t.procedure
    .input(z.object({ index: z.string().meta({ examples: ['sacred-flame'] }) }))
    .output(SpellSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSubclassesIndex: t.procedure
    .input(
      z.object({
        index: z
          .enum([
            'berserker',
            'champion',
            'devotion',
            'draconic',
            'evocation',
            'fiend',
            'hunter',
            'land',
            'life',
            'lore',
            'open-hand',
            'thief',
          ])
          .meta({ examples: ['fiend'] }),
      }),
    )
    .output(SubclassSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSubclassesIndexFeatures: t.procedure
    .input(
      z.object({
        index: z
          .enum([
            'berserker',
            'champion',
            'devotion',
            'draconic',
            'evocation',
            'fiend',
            'hunter',
            'land',
            'life',
            'lore',
            'open-hand',
            'thief',
          ])
          .meta({ examples: ['fiend'] }),
      }),
    )
    .output(APIReferenceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSubclassesIndexLevels: t.procedure
    .input(
      z.object({
        index: z
          .enum([
            'berserker',
            'champion',
            'devotion',
            'draconic',
            'evocation',
            'fiend',
            'hunter',
            'land',
            'life',
            'lore',
            'open-hand',
            'thief',
          ])
          .meta({ examples: ['fiend'] }),
      }),
    )
    .output(z.array(SubclassLevelResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSubclassesIndexLevelsSubclassLevel: t.procedure
    .input(
      z.object({
        index: z
          .enum([
            'berserker',
            'champion',
            'devotion',
            'draconic',
            'evocation',
            'fiend',
            'hunter',
            'land',
            'life',
            'lore',
            'open-hand',
            'thief',
          ])
          .meta({ examples: ['fiend'] }),
        subclass_level: z.int().min(1).max(20),
      }),
    )
    .output(SubclassLevelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSubclassesIndexLevelsSubclassLevelFeatures: t.procedure
    .input(
      z.object({
        index: z
          .enum([
            'berserker',
            'champion',
            'devotion',
            'draconic',
            'evocation',
            'fiend',
            'hunter',
            'land',
            'life',
            'lore',
            'open-hand',
            'thief',
          ])
          .meta({ examples: ['fiend'] }),
        subclass_level: z.int().min(0).max(20),
      }),
    )
    .output(APIReferenceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSubracesIndex: t.procedure
    .input(
      z.object({
        index: z
          .enum(['high-elf', 'hill-dwarf', 'lightfoot-halfling', 'rock-gnome'])
          .meta({ examples: ['hill-dwarf'] }),
      }),
    )
    .output(SubraceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSubracesIndexProficiencies: t.procedure
    .input(
      z.object({
        index: z
          .enum(['high-elf', 'hill-dwarf', 'lightfoot-halfling', 'rock-gnome'])
          .meta({ examples: ['hill-dwarf'] }),
      }),
    )
    .output(APIReferenceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSubracesIndexTraits: t.procedure
    .input(
      z.object({
        index: z
          .enum(['high-elf', 'hill-dwarf', 'lightfoot-halfling', 'rock-gnome'])
          .meta({ examples: ['hill-dwarf'] }),
      }),
    )
    .output(APIReferenceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTraitsIndex: t.procedure
    .input(
      z.object({
        index: z
          .enum([
            'artificers-lore',
            'brave',
            'breath-weapon',
            'damage-resistance',
            'darkvision',
            'draconic-ancestry',
            'draconic-ancestry-black',
            'draconic-ancestry-blue',
            'draconic-ancestry-brass',
            'draconic-ancestry-bronze',
            'draconic-ancestry-copper',
            'draconic-ancestry-gold',
            'draconic-ancestry-green',
            'draconic-ancestry-red',
            'draconic-ancestry-silver',
            'draconic-ancestry-white',
            'dwarven-combat-training',
            'dwarven-resilience',
            'dwarven-toughness',
            'elf-weapon-training',
            'extra-language',
            'fey-ancestry',
            'gnome-cunning',
            'halfling-nimbleness',
            'hellish-resistance',
            'high-elf-cantrip',
            'infernal-legacy',
            'keen-senses',
            'lucky',
            'menacing',
            'naturally-stealthy',
            'relentless-endurance',
            'savage-attacks',
            'skill-versatility',
            'stonecunning',
            'tinker',
            'tool-proficiency',
            'trance',
          ])
          .meta({ examples: ['trance'] }),
      }),
    )
    .output(TraitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWeaponPropertiesIndex: t.procedure
    .input(
      z.object({
        index: z
          .enum([
            'ammunition',
            'finesse',
            'heavy',
            'light',
            'loading',
            'monk',
            'reach',
            'special',
            'thrown',
            'two-handed',
            'versatile',
          ])
          .meta({ examples: ['ammunition'] }),
      }),
    )
    .output(WeaponPropertySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEndpoint: t.procedure
    .input(
      z.object({
        endpoint: z
          .enum([
            'ability-scores',
            'alignments',
            'backgrounds',
            'classes',
            'conditions',
            'damage-types',
            'equipment',
            'equipment-categories',
            'feats',
            'features',
            'languages',
            'magic-items',
            'magic-schools',
            'monsters',
            'proficiencies',
            'races',
            'rule-sections',
            'rules',
            'skills',
            'spells',
            'subclasses',
            'subraces',
            'traits',
            'weapon-properties',
          ])
          .meta({ examples: ['ability-scores'] }),
      }),
    )
    .output(APIReferenceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
