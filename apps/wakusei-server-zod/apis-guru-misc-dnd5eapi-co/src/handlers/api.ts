import { os } from '@orpc/server'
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

export const getApi = os
  .route({
    method: 'GET',
    path: '/api',
    tags: ['Common'],
    summary: 'Get all resource URLs.',
    description:
      "Making a request to the API's base URL returns an object containing available endpoints.",
  })
  .output(z.record(z.string(), z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAbilityScoresIndex = os
  .route({
    method: 'GET',
    path: '/api/ability-scores/{index}',
    tags: ['Character Data'],
    summary: 'Get an ability score by index.',
    description:
      "# Ability Score\n\nRepresents one of the six abilities that describes a creature's physical and mental characteristics. The three main rolls of the game - the ability check, the saving throw, and the attack roll - rely on the ability scores. [[SRD p76](https://media.wizards.com/2016/downloads/DND/SRD-OGL_V5.1.pdf#page=76)]\n",
  })
  .input(
    z.object({
      index: z.enum(['cha', 'con', 'dex', 'int', 'str', 'wis']).meta({ examples: ['cha'] }),
    }),
  )
  .output(AbilityScoreSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAlignmentsIndex = os
  .route({
    method: 'GET',
    path: '/api/alignments/{index}',
    tags: ['Character Data'],
    summary: 'Get an alignment by index.',
    description:
      '# Alignment\n\nA typical creature in the game world has an alignment, which broadly describes its moral and personal attitudes. Alignment is a combination of two factors: one identifies morality (good, evil, or neutral), and the other describes attitudes toward society and order (lawful, chaotic, or neutral). Thus, nine distinct alignments define the possible combinations.[[SRD p58](https://media.wizards.com/2016/downloads/DND/SRD-OGL_V5.1.pdf#page=58)]\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiBackgroundsIndex = os
  .route({
    method: 'GET',
    path: '/api/backgrounds/{index}',
    tags: ['Character Data'],
    summary: 'Get a background by index.',
    description:
      "# Background\n\nEvery story has a beginning. Your character's background reveals where you came from, how you became an adventurer, and your place in the world. Choosing a background provides you with important story cues about your character's identity. [[SRD p60](https://media.wizards.com/2016/downloads/DND/SRD-OGL_V5.1.pdf#page=60)]\n\n_Note:_ acolyte is the only background included in the SRD.\n",
  })
  .input(z.object({ index: z.literal('acolyte').meta({ examples: ['acolyte'] }) }))
  .output(BackgroundSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiClassesIndex = os
  .route({
    method: 'GET',
    path: '/api/classes/{index}',
    tags: ['Class'],
    summary: 'Get a class by index.',
    description:
      "# Class\n\nA character class is a fundamental part of the identity and nature of\ncharacters in the Dungeons & Dragons role-playing game. A character's\ncapabilities, strengths, and weaknesses are largely defined by its class.\nA character's class affects a character's available skills and abilities. [[SRD p8-55](https://media.wizards.com/2016/downloads/DND/SRD-OGL_V5.1.pdf#page=8)]\n",
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiClassesIndexFeatures = os
  .route({
    method: 'GET',
    path: '/api/classes/{index}/features',
    tags: ['Class Resource Lists'],
    summary: 'Get features available for a class.',
    successDescription: 'List of features for the class.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiClassesIndexLevels = os
  .route({
    method: 'GET',
    path: '/api/classes/{index}/levels',
    tags: ['Class Levels'],
    summary: 'Get all level resources for a class.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiClassesIndexLevelsClassLevel = os
  .route({
    method: 'GET',
    path: '/api/classes/{index}/levels/{class_level}',
    tags: ['Class Levels'],
    summary: 'Get level resource for a class and level.',
  })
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
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(0).max(20),
        )
        .meta({ examples: [3] }),
    }),
  )
  .output(ClassLevelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiClassesIndexLevelsClassLevelFeatures = os
  .route({
    method: 'GET',
    path: '/api/classes/{index}/levels/{class_level}/features',
    tags: ['Class Levels'],
    summary: 'Get features available to a class at the requested level.',
  })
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
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(0).max(20),
        )
        .meta({ examples: [3] }),
    }),
  )
  .output(APIReferenceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiClassesIndexLevelsSpellLevelSpells = os
  .route({
    method: 'GET',
    path: '/api/classes/{index}/levels/{spell_level}/spells',
    tags: ['Class Levels'],
    summary: 'Get spells of the requested level available to the class.',
  })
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
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(1).max(9),
        )
        .meta({ examples: [4] }),
    }),
  )
  .output(APIReferenceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiClassesIndexMultiClassing = os
  .route({
    method: 'GET',
    path: '/api/classes/{index}/multi-classing',
    tags: ['Class'],
    summary: 'Get multiclassing resource for a class.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiClassesIndexProficiencies = os
  .route({
    method: 'GET',
    path: '/api/classes/{index}/proficiencies',
    tags: ['Class Resource Lists'],
    summary: 'Get proficiencies available for a class.',
    successDescription: 'List of proficiencies for the class.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiClassesIndexSpellcasting = os
  .route({
    method: 'GET',
    path: '/api/classes/{index}/spellcasting',
    tags: ['Class'],
    summary: 'Get spellcasting info for a class.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiClassesIndexSpells = os
  .route({
    method: 'GET',
    path: '/api/classes/{index}/spells',
    tags: ['Class Resource Lists'],
    summary: 'Get spells available for a class.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiClassesIndexSubclasses = os
  .route({
    method: 'GET',
    path: '/api/classes/{index}/subclasses',
    tags: ['Class Resource Lists'],
    summary: 'Get subclasses available for a class.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiConditionsIndex = os
  .route({
    method: 'GET',
    path: '/api/conditions/{index}',
    tags: ['Game Mechanics'],
    summary: 'Get a condition by index.',
    description:
      '# Condition\n\nA condition alters a creature’s capabilities in a variety of ways and can \narise as a result of a spell, a class feature, a monster’s attack, or other \neffect. Most conditions, such as blinded, are impairments, but a few, such \nas invisible, can be advantageous.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiDamageTypesIndex = os
  .route({
    method: 'GET',
    path: '/api/damage-types/{index}',
    tags: ['Game Mechanics'],
    summary: 'Get a damage type by index.',
    description:
      '# Damage type\n\nDifferent attacks, damaging spells, and other harmful effects deal different \ntypes of damage. Damage types have no rules of their own, but other rules, \nsuch as damage resistance, rely on the types.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiEquipmentCategoriesIndex = os
  .route({
    method: 'GET',
    path: '/api/equipment-categories/{index}',
    tags: ['Equipment'],
    summary: 'Get an equipment category by index.',
    description: 'These are the categories that various equipment fall under.',
  })
  .input(z.object({ index: z.string() }))
  .output(EquipmentCategorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiEquipmentIndex = os
  .route({
    method: 'GET',
    path: '/api/equipment/{index}',
    tags: ['Equipment'],
    summary: 'Get an equipment item by index.',
    description:
      '# Equipment\n\nOpportunities abound to find treasure, equipment, weapons, armor, and more \nin the dungeons you explore. Normally, you can sell your treasures and \ntrinkets when you return to a town or other settlement, provided that you \ncan find buyers and merchants interested in your loot.\n',
  })
  .input(z.object({ index: z.string().meta({ examples: ['club'] }) }))
  .output(EquipmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiFeatsIndex = os
  .route({
    method: 'GET',
    path: '/api/feats/{index}',
    tags: ['Feats'],
    summary: 'Get a feat by index.',
    description:
      '# Feat \n\nA feat is a boon a character can receive at level up instead of an ability score increase.\n',
  })
  .input(z.object({ index: z.literal('grappler') }))
  .output(FeatSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiFeaturesIndex = os
  .route({
    method: 'GET',
    path: '/api/features/{index}',
    tags: ['Features'],
    summary: 'Get a feature by index.',
    description:
      '# Feature \n\nWhen you gain a new level in a class, you get its features for that level. \nYou don’t, however, receive the class’s starting Equipment, and a few \nfeatures have additional rules when you’re multiclassing: Channel Divinity, \nExtra Attack, Unarmored Defense, and Spellcasting.\n',
  })
  .input(z.object({ index: z.string() }))
  .output(FeatureSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLanguagesIndex = os
  .route({
    method: 'GET',
    path: '/api/languages/{index}',
    tags: ['Character Data'],
    summary: 'Get a language by index.',
    description:
      '# Language\n\nYour race indicates the languages your character can speak by default, and your background might give you access to one or more additional languages of your choice. [[SRD p59](https://media.wizards.com/2016/downloads/DND/SRD-OGL_V5.1.pdf#page=59)]\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMagicItemsIndex = os
  .route({
    method: 'GET',
    path: '/api/magic-items/{index}',
    tags: ['Equipment'],
    summary: 'Get a magic item by index.',
    description: 'These are the various magic items you can find in the game.',
  })
  .input(z.object({ index: z.string() }))
  .output(MagicItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMagicSchoolsIndex = os
  .route({
    method: 'GET',
    path: '/api/magic-schools/{index}',
    tags: ['Game Mechanics'],
    summary: 'Get a magic school by index.',
    description:
      '# Magic School\n\nAcademies of magic group spells into eight categories called schools of \nmagic. Scholars, particularly wizards, apply these categories to all spells, \nbelieving that all magic functions in essentially the same way, whether it \nderives from rigorous study or is bestowed by a deity.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMonsters = os
  .route({
    method: 'GET',
    path: '/api/monsters',
    tags: ['Monsters'],
    summary: 'Get list of monsters with optional filtering',
  })
  .input(
    z.object({
      challenge_rating: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(APIReferenceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMonstersIndex = os
  .route({
    method: 'GET',
    path: '/api/monsters/{index}',
    tags: ['Monsters'],
    summary: 'Get monster by index.',
  })
  .input(z.object({ index: z.string().meta({ examples: ['aboleth'] }) }))
  .output(MonsterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiProficienciesIndex = os
  .route({
    method: 'GET',
    path: '/api/proficiencies/{index}',
    tags: ['Character Data'],
    summary: 'Get a proficiency by index.',
    description:
      '# Proficiency \n\nBy virtue of race, class, and background a character is proficient at using certain skills, weapons, and equipment. Characters can also gain additional proficiencies at higher levels or by multiclassing. A characters starting proficiencies are determined during character creation.\n',
  })
  .input(z.object({ index: z.string().meta({ examples: ['medium-armor'] }) }))
  .output(ProficiencySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRacesIndex = os
  .route({
    method: 'GET',
    path: '/api/races/{index}',
    tags: ['Races'],
    summary: 'Get a race by index.',
    description:
      'Each race grants your character ability and skill bonuses as well as racial traits.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRacesIndexProficiencies = os
  .route({
    method: 'GET',
    path: '/api/races/{index}/proficiencies',
    tags: ['Races'],
    summary: 'Get proficiencies available for a race.',
    successDescription: 'List of proficiencies for the race.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRacesIndexSubraces = os
  .route({
    method: 'GET',
    path: '/api/races/{index}/subraces',
    tags: ['Races'],
    summary: 'Get subraces available for a race.',
    successDescription: 'List of subraces for the race.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRacesIndexTraits = os
  .route({
    method: 'GET',
    path: '/api/races/{index}/traits',
    tags: ['Races'],
    summary: 'Get traits available for a race.',
    successDescription: 'List of traits for the race.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRuleSectionsIndex = os
  .route({
    method: 'GET',
    path: '/api/rule-sections/{index}',
    tags: ['Rules'],
    summary: 'Get a rule section by index.',
    description:
      'Rule sections represent a sub-heading and text that can be found underneath a rule heading in the SRD.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRulesIndex = os
  .route({
    method: 'GET',
    path: '/api/rules/{index}',
    tags: ['Rules'],
    summary: 'Get a rule by index.',
    description:
      '# Rule \n\nRules are pages in the SRD that document the mechanics of Dungeons and Dragons. \nRules have descriptions which is the text directly underneath the rule heading \nin the SRD. Rules also have subsections for each heading underneath the rule in the SRD.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSkillsIndex = os
  .route({
    method: 'GET',
    path: '/api/skills/{index}',
    tags: ['Character Data'],
    summary: 'Get a skill by index.',
    description:
      "# Skill\n\nEach ability covers a broad range of capabilities, including skills that a character or a monster can be proficient in. A skill represents a specific aspect of an ability score, and an individual's proficiency in a skill demonstrates a focus on that aspect. [[SRD p77](https://media.wizards.com/2016/downloads/DND/SRD-OGL_V5.1.pdf#page=77)]\n",
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSpells = os
  .route({
    method: 'GET',
    path: '/api/spells',
    tags: ['Spells'],
    summary: 'Get list of spells with optional filtering.',
  })
  .input(
    z.object({
      level: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          ),
        )
        .exactOptional(),
      school: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(APIReferenceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSpellsIndex = os
  .route({
    method: 'GET',
    path: '/api/spells/{index}',
    tags: ['Spells'],
    summary: 'Get a spell by index.',
  })
  .input(z.object({ index: z.string().meta({ examples: ['sacred-flame'] }) }))
  .output(SpellSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSubclassesIndex = os
  .route({
    method: 'GET',
    path: '/api/subclasses/{index}',
    tags: ['Subclasses'],
    summary: 'Get a subclass by index.',
    description: 'Subclasses reflect the different paths a class may take as levels are gained.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSubclassesIndexFeatures = os
  .route({
    method: 'GET',
    path: '/api/subclasses/{index}/features',
    tags: ['Subclasses'],
    summary: 'Get features available for a subclass.',
    successDescription: 'List of features for the subclass.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSubclassesIndexLevels = os
  .route({
    method: 'GET',
    path: '/api/subclasses/{index}/levels',
    tags: ['Subclasses'],
    summary: 'Get all level resources for a subclass.',
    successDescription: 'List of level resource for the subclass.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSubclassesIndexLevelsSubclassLevel = os
  .route({
    method: 'GET',
    path: '/api/subclasses/{index}/levels/{subclass_level}',
    tags: ['Subclasses'],
    summary: 'Get level resources for a subclass and level.',
    successDescription: 'Level resource for the subclass and level.',
  })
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
      subclass_level: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(20),
      ),
    }),
  )
  .output(SubclassLevelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSubclassesIndexLevelsSubclassLevelFeatures = os
  .route({
    method: 'GET',
    path: '/api/subclasses/{index}/levels/{subclass_level}/features',
    tags: ['Subclasses'],
    summary: 'Get features of the requested spell level available to the class.',
    successDescription: 'List of features for the subclass and level.',
  })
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
      subclass_level: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(20),
      ),
    }),
  )
  .output(APIReferenceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSubracesIndex = os
  .route({
    method: 'GET',
    path: '/api/subraces/{index}',
    tags: ['Subraces'],
    summary: 'Get a subrace by index.',
    description: 'Subraces reflect the different varieties of a certain parent race.',
  })
  .input(
    z.object({
      index: z
        .enum(['high-elf', 'hill-dwarf', 'lightfoot-halfling', 'rock-gnome'])
        .meta({ examples: ['hill-dwarf'] }),
    }),
  )
  .output(SubraceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSubracesIndexProficiencies = os
  .route({
    method: 'GET',
    path: '/api/subraces/{index}/proficiencies',
    tags: ['Subraces'],
    summary: 'Get proficiences available for a subrace.',
    successDescription: 'List of proficiences for the subrace.',
  })
  .input(
    z.object({
      index: z
        .enum(['high-elf', 'hill-dwarf', 'lightfoot-halfling', 'rock-gnome'])
        .meta({ examples: ['hill-dwarf'] }),
    }),
  )
  .output(APIReferenceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSubracesIndexTraits = os
  .route({
    method: 'GET',
    path: '/api/subraces/{index}/traits',
    tags: ['Subraces'],
    summary: 'Get traits available for a subrace.',
    successDescription: 'List of traits for the subrace.',
  })
  .input(
    z.object({
      index: z
        .enum(['high-elf', 'hill-dwarf', 'lightfoot-halfling', 'rock-gnome'])
        .meta({ examples: ['hill-dwarf'] }),
    }),
  )
  .output(APIReferenceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTraitsIndex = os
  .route({
    method: 'GET',
    path: '/api/traits/{index}',
    tags: ['Traits'],
    summary: 'Get a trait by index.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiWeaponPropertiesIndex = os
  .route({
    method: 'GET',
    path: '/api/weapon-properties/{index}',
    tags: ['Equipment'],
    summary: 'Get a weapon property by index.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiEndpoint = os
  .route({
    method: 'GET',
    path: '/api/{endpoint}',
    tags: ['Common'],
    summary: 'Get list of all available resources for an endpoint.',
    description:
      'Currently only the [`/spells`](#get-/api/spells) and [`/monsters`](#get-/api/monsters) endpoints support filtering with query parameters. Use of these query parameters is documented under the respective [Spells](#tag--Spells) and [Monsters](#tag--Monsters) sections.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
