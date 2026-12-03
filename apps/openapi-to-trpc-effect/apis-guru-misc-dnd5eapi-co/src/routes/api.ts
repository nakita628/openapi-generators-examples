import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
  getApi: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAbilityScoresIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals(['cha', 'con', 'dex', 'int', 'str', 'wis']).annotate({
            jsonSchemaExamples: ['cha'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AbilityScoreSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlignmentsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
            'chaotic-neutral',
            'chaotic-evil',
            'chaotic-good',
            'lawful-neutral',
            'lawful-evil',
            'lawful-good',
            'neutral',
            'neutral-evil',
            'neutral-good',
          ]).annotate({ jsonSchemaExamples: ['chaotic-neutral'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AlignmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBackgroundsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literal('acolyte').annotate({ jsonSchemaExamples: ['acolyte'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BackgroundSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClassesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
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
          ]).annotate({ jsonSchemaExamples: ['paladin'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClassSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClassesIndexFeatures: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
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
          ]).annotate({ jsonSchemaExamples: ['paladin'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(APIReferenceListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClassesIndexLevels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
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
          ]).annotate({ jsonSchemaExamples: ['paladin'] }),
          subclass: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ClassLevelSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClassesIndexLevelsClassLevel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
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
          ]).annotate({ jsonSchemaExamples: ['paladin'] }),
          class_level: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(20),
          ).annotate({ jsonSchemaExamples: [3] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClassLevelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClassesIndexLevelsClassLevelFeatures: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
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
          ]).annotate({ jsonSchemaExamples: ['paladin'] }),
          class_level: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(20),
          ).annotate({ jsonSchemaExamples: [3] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(APIReferenceListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClassesIndexLevelsSpellLevelSpells: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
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
          ]).annotate({ jsonSchemaExamples: ['paladin'] }),
          spell_level: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(9),
          ).annotate({ jsonSchemaExamples: [4] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(APIReferenceListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClassesIndexMultiClassing: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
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
          ]).annotate({ jsonSchemaExamples: ['paladin'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MulticlassingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClassesIndexProficiencies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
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
          ]).annotate({ jsonSchemaExamples: ['paladin'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(APIReferenceListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClassesIndexSpellcasting: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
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
          ]).annotate({ jsonSchemaExamples: ['paladin'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpellcastingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClassesIndexSpells: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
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
          ]).annotate({ jsonSchemaExamples: ['paladin'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(APIReferenceListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClassesIndexSubclasses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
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
          ]).annotate({ jsonSchemaExamples: ['paladin'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(APIReferenceListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiConditionsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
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
          ]).annotate({ jsonSchemaExamples: ['blinded'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConditionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDamageTypesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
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
          ]).annotate({ jsonSchemaExamples: ['acid'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DamageTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEquipmentCategoriesIndex: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ index: Schema.String })))
    .output(Schema.toStandardSchemaV1(EquipmentCategorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEquipmentIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ index: Schema.String.annotate({ jsonSchemaExamples: ['club'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EquipmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFeatsIndex: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ index: Schema.Literal('grappler') })))
    .output(Schema.toStandardSchemaV1(FeatSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFeaturesIndex: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ index: Schema.String })))
    .output(Schema.toStandardSchemaV1(FeatureSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLanguagesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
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
          ]).annotate({ jsonSchemaExamples: ['abyssal'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LanguageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMagicItemsIndex: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ index: Schema.String })))
    .output(Schema.toStandardSchemaV1(MagicItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMagicSchoolsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
            'abjuration',
            'conjuration',
            'divination',
            'enchantment',
            'evocation',
            'illusion',
            'necromancy',
            'transmutation',
          ]).annotate({ jsonSchemaExamples: ['abjuration'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MagicSchoolSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMonsters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ challenge_rating: Schema.optionalKey(Schema.Array(Schema.Number)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(APIReferenceListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMonstersIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ index: Schema.String.annotate({ jsonSchemaExamples: ['aboleth'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MonsterSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProficienciesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ index: Schema.String.annotate({ jsonSchemaExamples: ['medium-armor'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProficiencySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRacesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
            'dragonborn',
            'dwarf',
            'elf',
            'gnome',
            'half-elf',
            'half-orc',
            'halfling',
            'human',
            'tiefling',
          ]).annotate({ jsonSchemaExamples: ['elf'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRacesIndexProficiencies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
            'dragonborn',
            'dwarf',
            'elf',
            'gnome',
            'half-elf',
            'half-orc',
            'halfling',
            'human',
            'tiefling',
          ]).annotate({ jsonSchemaExamples: ['elf'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(APIReferenceListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRacesIndexSubraces: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
            'dragonborn',
            'dwarf',
            'elf',
            'gnome',
            'half-elf',
            'half-orc',
            'halfling',
            'human',
            'tiefling',
          ]).annotate({ jsonSchemaExamples: ['elf'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(APIReferenceListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRacesIndexTraits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
            'dragonborn',
            'dwarf',
            'elf',
            'gnome',
            'half-elf',
            'half-orc',
            'halfling',
            'human',
            'tiefling',
          ]).annotate({ jsonSchemaExamples: ['elf'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(APIReferenceListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRuleSectionsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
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
          ]).annotate({ jsonSchemaExamples: ['traps'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RuleSectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
            'adventuring',
            'appendix',
            'combat',
            'equipment',
            'spellcasting',
            'using-ability-scores',
          ]).annotate({ jsonSchemaExamples: ['adventuring'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSkillsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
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
          ]).annotate({ jsonSchemaExamples: ['nature'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SkillSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSpells: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          level: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          school: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(APIReferenceListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSpellsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ index: Schema.String.annotate({ jsonSchemaExamples: ['sacred-flame'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpellSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSubclassesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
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
          ]).annotate({ jsonSchemaExamples: ['fiend'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubclassSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSubclassesIndexFeatures: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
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
          ]).annotate({ jsonSchemaExamples: ['fiend'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(APIReferenceListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSubclassesIndexLevels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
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
          ]).annotate({ jsonSchemaExamples: ['fiend'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SubclassLevelResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSubclassesIndexLevelsSubclassLevel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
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
          ]).annotate({ jsonSchemaExamples: ['fiend'] }),
          subclass_level: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(20),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubclassLevelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSubclassesIndexLevelsSubclassLevelFeatures: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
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
          ]).annotate({ jsonSchemaExamples: ['fiend'] }),
          subclass_level: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(20),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(APIReferenceListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSubracesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
            'high-elf',
            'hill-dwarf',
            'lightfoot-halfling',
            'rock-gnome',
          ]).annotate({ jsonSchemaExamples: ['hill-dwarf'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubraceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSubracesIndexProficiencies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
            'high-elf',
            'hill-dwarf',
            'lightfoot-halfling',
            'rock-gnome',
          ]).annotate({ jsonSchemaExamples: ['hill-dwarf'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(APIReferenceListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSubracesIndexTraits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
            'high-elf',
            'hill-dwarf',
            'lightfoot-halfling',
            'rock-gnome',
          ]).annotate({ jsonSchemaExamples: ['hill-dwarf'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(APIReferenceListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTraitsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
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
          ]).annotate({ jsonSchemaExamples: ['trance'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TraitSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWeaponPropertiesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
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
          ]).annotate({ jsonSchemaExamples: ['ammunition'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WeaponPropertySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEndpoint: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          endpoint: Schema.Literals([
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
          ]).annotate({ jsonSchemaExamples: ['ability-scores'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(APIReferenceListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
