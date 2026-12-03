import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
  getApi: t.procedure.output(v.record(v.string(), v.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAbilityScoresIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(
          v.picklist(['cha', 'con', 'dex', 'int', 'str', 'wis']),
          v.metadata({ examples: ['cha'] }),
        ),
      }),
    )
    .output(AbilityScoreSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlignmentsIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(
          v.picklist([
            'chaotic-neutral',
            'chaotic-evil',
            'chaotic-good',
            'lawful-neutral',
            'lawful-evil',
            'lawful-good',
            'neutral',
            'neutral-evil',
            'neutral-good',
          ]),
          v.metadata({ examples: ['chaotic-neutral'] }),
        ),
      }),
    )
    .output(AlignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBackgroundsIndex: t.procedure
    .input(v.object({ index: v.pipe(v.literal('acolyte'), v.metadata({ examples: ['acolyte'] })) }))
    .output(BackgroundSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClassesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['paladin'] }),
        ),
      }),
    )
    .output(ClassSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClassesIndexFeatures: t.procedure
    .input(
      v.object({
        index: v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['paladin'] }),
        ),
      }),
    )
    .output(APIReferenceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClassesIndexLevels: t.procedure
    .input(
      v.object({
        index: v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['paladin'] }),
        ),
        subclass: v.optional(v.string()),
      }),
    )
    .output(v.array(ClassLevelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClassesIndexLevelsClassLevel: t.procedure
    .input(
      v.object({
        index: v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['paladin'] }),
        ),
        class_level: v.pipe(
          v.pipe(v.number(), v.minValue(0), v.maxValue(20)),
          v.metadata({ examples: [3] }),
        ),
      }),
    )
    .output(ClassLevelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClassesIndexLevelsClassLevelFeatures: t.procedure
    .input(
      v.object({
        index: v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['paladin'] }),
        ),
        class_level: v.pipe(
          v.pipe(v.number(), v.minValue(0), v.maxValue(20)),
          v.metadata({ examples: [3] }),
        ),
      }),
    )
    .output(APIReferenceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClassesIndexLevelsSpellLevelSpells: t.procedure
    .input(
      v.object({
        index: v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['paladin'] }),
        ),
        spell_level: v.pipe(
          v.pipe(v.number(), v.minValue(1), v.maxValue(9)),
          v.metadata({ examples: [4] }),
        ),
      }),
    )
    .output(APIReferenceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClassesIndexMultiClassing: t.procedure
    .input(
      v.object({
        index: v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['paladin'] }),
        ),
      }),
    )
    .output(MulticlassingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClassesIndexProficiencies: t.procedure
    .input(
      v.object({
        index: v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['paladin'] }),
        ),
      }),
    )
    .output(APIReferenceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClassesIndexSpellcasting: t.procedure
    .input(
      v.object({
        index: v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['paladin'] }),
        ),
      }),
    )
    .output(SpellcastingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClassesIndexSpells: t.procedure
    .input(
      v.object({
        index: v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['paladin'] }),
        ),
      }),
    )
    .output(APIReferenceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClassesIndexSubclasses: t.procedure
    .input(
      v.object({
        index: v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['paladin'] }),
        ),
      }),
    )
    .output(APIReferenceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiConditionsIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['blinded'] }),
        ),
      }),
    )
    .output(ConditionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDamageTypesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['acid'] }),
        ),
      }),
    )
    .output(DamageTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEquipmentCategoriesIndex: t.procedure
    .input(v.object({ index: v.string() }))
    .output(EquipmentCategorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEquipmentIndex: t.procedure
    .input(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['club'] })) }))
    .output(EquipmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFeatsIndex: t.procedure
    .input(v.object({ index: v.literal('grappler') }))
    .output(FeatSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFeaturesIndex: t.procedure
    .input(v.object({ index: v.string() }))
    .output(FeatureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLanguagesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['abyssal'] }),
        ),
      }),
    )
    .output(LanguageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMagicItemsIndex: t.procedure
    .input(v.object({ index: v.string() }))
    .output(MagicItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMagicSchoolsIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(
          v.picklist([
            'abjuration',
            'conjuration',
            'divination',
            'enchantment',
            'evocation',
            'illusion',
            'necromancy',
            'transmutation',
          ]),
          v.metadata({ examples: ['abjuration'] }),
        ),
      }),
    )
    .output(MagicSchoolSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMonsters: t.procedure
    .input(v.partial(v.object({ challenge_rating: v.array(v.number()) })))
    .output(APIReferenceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMonstersIndex: t.procedure
    .input(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['aboleth'] })) }))
    .output(MonsterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProficienciesIndex: t.procedure
    .input(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['medium-armor'] })) }))
    .output(ProficiencySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRacesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(
          v.picklist([
            'dragonborn',
            'dwarf',
            'elf',
            'gnome',
            'half-elf',
            'half-orc',
            'halfling',
            'human',
            'tiefling',
          ]),
          v.metadata({ examples: ['elf'] }),
        ),
      }),
    )
    .output(RaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRacesIndexProficiencies: t.procedure
    .input(
      v.object({
        index: v.pipe(
          v.picklist([
            'dragonborn',
            'dwarf',
            'elf',
            'gnome',
            'half-elf',
            'half-orc',
            'halfling',
            'human',
            'tiefling',
          ]),
          v.metadata({ examples: ['elf'] }),
        ),
      }),
    )
    .output(APIReferenceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRacesIndexSubraces: t.procedure
    .input(
      v.object({
        index: v.pipe(
          v.picklist([
            'dragonborn',
            'dwarf',
            'elf',
            'gnome',
            'half-elf',
            'half-orc',
            'halfling',
            'human',
            'tiefling',
          ]),
          v.metadata({ examples: ['elf'] }),
        ),
      }),
    )
    .output(APIReferenceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRacesIndexTraits: t.procedure
    .input(
      v.object({
        index: v.pipe(
          v.picklist([
            'dragonborn',
            'dwarf',
            'elf',
            'gnome',
            'half-elf',
            'half-orc',
            'halfling',
            'human',
            'tiefling',
          ]),
          v.metadata({ examples: ['elf'] }),
        ),
      }),
    )
    .output(APIReferenceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRuleSectionsIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['traps'] }),
        ),
      }),
    )
    .output(RuleSectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(
          v.picklist([
            'adventuring',
            'appendix',
            'combat',
            'equipment',
            'spellcasting',
            'using-ability-scores',
          ]),
          v.metadata({ examples: ['adventuring'] }),
        ),
      }),
    )
    .output(RuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSkillsIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['nature'] }),
        ),
      }),
    )
    .output(SkillSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSpells: t.procedure
    .input(
      v.partial(
        v.object({ level: v.array(v.pipe(v.number(), v.integer())), school: v.array(v.string()) }),
      ),
    )
    .output(APIReferenceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSpellsIndex: t.procedure
    .input(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['sacred-flame'] })) }))
    .output(SpellSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSubclassesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['fiend'] }),
        ),
      }),
    )
    .output(SubclassSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSubclassesIndexFeatures: t.procedure
    .input(
      v.object({
        index: v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['fiend'] }),
        ),
      }),
    )
    .output(APIReferenceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSubclassesIndexLevels: t.procedure
    .input(
      v.object({
        index: v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['fiend'] }),
        ),
      }),
    )
    .output(v.array(SubclassLevelResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSubclassesIndexLevelsSubclassLevel: t.procedure
    .input(
      v.object({
        index: v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['fiend'] }),
        ),
        subclass_level: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(20)),
      }),
    )
    .output(SubclassLevelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSubclassesIndexLevelsSubclassLevelFeatures: t.procedure
    .input(
      v.object({
        index: v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['fiend'] }),
        ),
        subclass_level: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(20)),
      }),
    )
    .output(APIReferenceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSubracesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(
          v.picklist(['high-elf', 'hill-dwarf', 'lightfoot-halfling', 'rock-gnome']),
          v.metadata({ examples: ['hill-dwarf'] }),
        ),
      }),
    )
    .output(SubraceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSubracesIndexProficiencies: t.procedure
    .input(
      v.object({
        index: v.pipe(
          v.picklist(['high-elf', 'hill-dwarf', 'lightfoot-halfling', 'rock-gnome']),
          v.metadata({ examples: ['hill-dwarf'] }),
        ),
      }),
    )
    .output(APIReferenceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSubracesIndexTraits: t.procedure
    .input(
      v.object({
        index: v.pipe(
          v.picklist(['high-elf', 'hill-dwarf', 'lightfoot-halfling', 'rock-gnome']),
          v.metadata({ examples: ['hill-dwarf'] }),
        ),
      }),
    )
    .output(APIReferenceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTraitsIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['trance'] }),
        ),
      }),
    )
    .output(TraitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWeaponPropertiesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['ammunition'] }),
        ),
      }),
    )
    .output(WeaponPropertySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEndpoint: t.procedure
    .input(
      v.object({
        endpoint: v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['ability-scores'] }),
        ),
      }),
    )
    .output(APIReferenceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
