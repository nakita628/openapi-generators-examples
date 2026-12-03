import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AbilityDetailSchema,
  BerryDetailSchema,
  BerryFirmnessDetailSchema,
  BerryFlavorDetailSchema,
  CharacteristicDetailSchema,
  ContestEffectDetailSchema,
  ContestTypeDetailSchema,
  CurrencyDetailSchema,
  EggGroupDetailSchema,
  EncounterConditionDetailSchema,
  EncounterConditionValueDetailSchema,
  EncounterMethodDetailSchema,
  EvolutionChainDetailSchema,
  EvolutionTriggerDetailSchema,
  EvolutionVariableDetailSchema,
  GenderDetailSchema,
  GenerationDetailSchema,
  GrowthRateDetailSchema,
  ItemAttributeDetailSchema,
  ItemCategoryDetailSchema,
  ItemDetailSchema,
  ItemFlingEffectDetailSchema,
  ItemPocketDetailSchema,
  LanguageDetailSchema,
  LocationAreaDetailSchema,
  LocationDetailSchema,
  MachineDetailSchema,
  MoveBattleStyleDetailSchema,
  MoveDamageClassDetailSchema,
  MoveDetailSchema,
  MoveLearnMethodDetailSchema,
  MoveMetaAilmentDetailSchema,
  MoveMetaCategoryDetailSchema,
  MoveTargetDetailSchema,
  NatureDetailSchema,
  PaginatedAbilitySummaryListSchema,
  PaginatedBerryFirmnessSummaryListSchema,
  PaginatedBerryFlavorSummaryListSchema,
  PaginatedBerrySummaryListSchema,
  PaginatedCharacteristicSummaryListSchema,
  PaginatedContestEffectSummaryListSchema,
  PaginatedContestTypeSummaryListSchema,
  PaginatedCurrencySummaryListSchema,
  PaginatedEggGroupSummaryListSchema,
  PaginatedEncounterConditionSummaryListSchema,
  PaginatedEncounterConditionValueSummaryListSchema,
  PaginatedEncounterMethodSummaryListSchema,
  PaginatedEvolutionChainSummaryListSchema,
  PaginatedEvolutionTriggerSummaryListSchema,
  PaginatedEvolutionVariableSummaryListSchema,
  PaginatedGenderSummaryListSchema,
  PaginatedGenerationSummaryListSchema,
  PaginatedGrowthRateSummaryListSchema,
  PaginatedItemAttributeSummaryListSchema,
  PaginatedItemCategorySummaryListSchema,
  PaginatedItemFlingEffectSummaryListSchema,
  PaginatedItemPocketSummaryListSchema,
  PaginatedItemSummaryListSchema,
  PaginatedLanguageSummaryListSchema,
  PaginatedLocationAreaSummaryListSchema,
  PaginatedLocationSummaryListSchema,
  PaginatedMachineSummaryListSchema,
  PaginatedMoveBattleStyleSummaryListSchema,
  PaginatedMoveDamageClassSummaryListSchema,
  PaginatedMoveLearnMethodSummaryListSchema,
  PaginatedMoveMetaAilmentSummaryListSchema,
  PaginatedMoveMetaCategorySummaryListSchema,
  PaginatedMoveSummaryListSchema,
  PaginatedMoveTargetSummaryListSchema,
  PaginatedNatureSummaryListSchema,
  PaginatedPalParkAreaSummaryListSchema,
  PaginatedPokeathlonStatSummaryListSchema,
  PaginatedPokedexSummaryListSchema,
  PaginatedPokemonColorSummaryListSchema,
  PaginatedPokemonFormSummaryListSchema,
  PaginatedPokemonHabitatSummaryListSchema,
  PaginatedPokemonShapeSummaryListSchema,
  PaginatedPokemonSpeciesSummaryListSchema,
  PaginatedPokemonSummaryListSchema,
  PaginatedRegionSummaryListSchema,
  PaginatedStatSummaryListSchema,
  PaginatedSuperContestEffectSummaryListSchema,
  PaginatedTypeSummaryListSchema,
  PaginatedVersionGroupSummaryListSchema,
  PaginatedVersionSummaryListSchema,
  PalParkAreaDetailSchema,
  PokeapiMetaResponseSchema,
  PokeathlonStatDetailSchema,
  PokedexDetailSchema,
  PokemonColorDetailSchema,
  PokemonDetailSchema,
  PokemonEncounterResponseSchema,
  PokemonFormDetailSchema,
  PokemonHabitatDetailSchema,
  PokemonShapeDetailSchema,
  PokemonSpeciesDetailSchema,
  RegionDetailSchema,
  StatDetailSchema,
  SuperContestEffectDetailSchema,
  TypeDetailSchema,
  VersionDetailSchema,
  VersionGroupDetailSchema,
} from '../components'

export const getApiV2Meta = os
  .route({
    method: 'GET',
    path: '/api/v2/meta/',
    tags: ['utility'],
    summary: 'Get API metadata',
    description:
      'Returns metadata about the current deployed version of the API, including the git commit hash, deploy date, and tag (if any).',
  })
  .output(PokeapiMetaResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Ability = os
  .route({
    method: 'GET',
    path: '/api/v2/ability/',
    tags: ['pokemon'],
    summary: 'List abilities',
    description:
      'Abilities provide passive effects for Pokémon in battle or in the overworld. Pokémon have multiple possible abilities but can have only one ability at a time. Check out [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Ability) for greater detail.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      q: v.optional(v.string()),
    }),
  )
  .output(PaginatedAbilitySummaryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2AbilityId = os
  .route({
    method: 'GET',
    path: '/api/v2/ability/{id}/',
    tags: ['pokemon'],
    summary: 'Get ability',
    description:
      'Abilities provide passive effects for Pokémon in battle or in the overworld. Pokémon have multiple possible abilities but can have only one ability at a time. Check out [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Ability) for greater detail.',
  })
  .input(v.object({ id: v.string() }))
  .output(AbilityDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Berry = os
  .route({
    method: 'GET',
    path: '/api/v2/berry/',
    tags: ['berries'],
    summary: 'List berries',
    description:
      'Berries are small fruits that can provide HP and status condition restoration, stat enhancement, and even damage negation when eaten by Pokémon. Check out [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Berry) for greater detail.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      q: v.optional(v.string()),
    }),
  )
  .output(PaginatedBerrySummaryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2BerryId = os
  .route({
    method: 'GET',
    path: '/api/v2/berry/{id}/',
    tags: ['berries'],
    summary: 'Get a berry',
    description:
      'Berries are small fruits that can provide HP and status condition restoration, stat enhancement, and even damage negation when eaten by Pokémon. Check out [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Berry) for greater detail.',
  })
  .input(v.object({ id: v.string() }))
  .output(BerryDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2BerryFirmness = os
  .route({
    method: 'GET',
    path: '/api/v2/berry-firmness/',
    tags: ['berries'],
    summary: 'List berry firmness',
    description:
      'Berries can be soft or hard. Check out [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Category:Berries_by_firmness) for greater detail.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      q: v.optional(v.string()),
    }),
  )
  .output(PaginatedBerryFirmnessSummaryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2BerryFirmnessId = os
  .route({
    method: 'GET',
    path: '/api/v2/berry-firmness/{id}/',
    tags: ['berries'],
    summary: 'Get berry by firmness',
    description:
      'Berries can be soft or hard. Check out [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Category:Berries_by_firmness) for greater detail.',
  })
  .input(v.object({ id: v.string() }))
  .output(BerryFirmnessDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2BerryFlavor = os
  .route({
    method: 'GET',
    path: '/api/v2/berry-flavor/',
    tags: ['berries'],
    summary: 'List berry flavors',
    description:
      'Flavors determine whether a Pokémon will benefit or suffer from eating a berry based on their **nature**. Check out [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Flavor) for greater detail.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      q: v.optional(v.string()),
    }),
  )
  .output(PaginatedBerryFlavorSummaryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2BerryFlavorId = os
  .route({
    method: 'GET',
    path: '/api/v2/berry-flavor/{id}/',
    tags: ['berries'],
    summary: 'Get berries by flavor',
    description:
      'Flavors determine whether a Pokémon will benefit or suffer from eating a berry based on their **nature**. Check out [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Flavor) for greater detail.',
  })
  .input(v.object({ id: v.string() }))
  .output(BerryFlavorDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Characteristic = os
  .route({
    method: 'GET',
    path: '/api/v2/characteristic/',
    tags: ['pokemon'],
    summary: 'List characteristics',
    description:
      "Characteristics indicate which stat contains a Pokémon's highest IV. A Pokémon's Characteristic is determined by the remainder of its highest IV divided by 5 (gene_modulo). Check out [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Characteristic) for greater detail.",
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(PaginatedCharacteristicSummaryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2CharacteristicId = os
  .route({
    method: 'GET',
    path: '/api/v2/characteristic/{id}/',
    tags: ['pokemon'],
    summary: 'Get characteristic',
    description:
      "Characteristics indicate which stat contains a Pokémon's highest IV. A Pokémon's Characteristic is determined by the remainder of its highest IV divided by 5 (gene_modulo). Check out [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Characteristic) for greater detail.",
  })
  .input(v.object({ id: v.string() }))
  .output(CharacteristicDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ContestType = os
  .route({
    method: 'GET',
    path: '/api/v2/contest-type/',
    tags: ['contests'],
    summary: 'List contest types',
    description:
      "Contest types are categories judges used to weigh a Pokémon's condition in Pokémon contests. Check out [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Contest_condition) for greater detail.",
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      q: v.optional(v.string()),
    }),
  )
  .output(PaginatedContestTypeSummaryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ContestTypeId = os
  .route({
    method: 'GET',
    path: '/api/v2/contest-type/{id}/',
    tags: ['contests'],
    summary: 'Get contest type',
    description:
      "Contest types are categories judges used to weigh a Pokémon's condition in Pokémon contests. Check out [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Contest_condition) for greater detail.",
  })
  .input(v.object({ id: v.string() }))
  .output(ContestTypeDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ContestEffect = os
  .route({
    method: 'GET',
    path: '/api/v2/contest-effect/',
    tags: ['contests'],
    summary: 'List contest effects',
    description: 'Contest effects refer to the effects of moves when used in contests.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(PaginatedContestEffectSummaryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ContestEffectId = os
  .route({
    method: 'GET',
    path: '/api/v2/contest-effect/{id}/',
    tags: ['contests'],
    summary: 'Get contest effect',
    description: 'Contest effects refer to the effects of moves when used in contests.',
  })
  .input(v.object({ id: v.string() }))
  .output(ContestEffectDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2EggGroup = os
  .route({
    method: 'GET',
    path: '/api/v2/egg-group/',
    tags: ['pokemon'],
    summary: 'List egg groups',
    description:
      'Egg Groups are categories which determine which Pokémon are able to interbreed. Pokémon may belong to either one or two Egg Groups. Check out [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Egg_Group) for greater detail.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      q: v.optional(v.string()),
    }),
  )
  .output(PaginatedEggGroupSummaryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2EggGroupId = os
  .route({
    method: 'GET',
    path: '/api/v2/egg-group/{id}/',
    tags: ['pokemon'],
    summary: 'Get egg group',
    description:
      'Egg Groups are categories which determine which Pokémon are able to interbreed. Pokémon may belong to either one or two Egg Groups. Check out [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Egg_Group) for greater detail.',
  })
  .input(v.object({ id: v.string() }))
  .output(EggGroupDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2EncounterMethod = os
  .route({
    method: 'GET',
    path: '/api/v2/encounter-method/',
    tags: ['encounters'],
    summary: 'List encounter methods',
    description:
      'Methods by which the player might can encounter Pokémon in the wild, e.g., walking in tall grass. Check out Bulbapedia for greater detail.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      q: v.optional(v.string()),
    }),
  )
  .output(PaginatedEncounterMethodSummaryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2EncounterMethodId = os
  .route({
    method: 'GET',
    path: '/api/v2/encounter-method/{id}/',
    tags: ['encounters'],
    summary: 'Get encounter method',
    description:
      'Methods by which the player might can encounter Pokémon in the wild, e.g., walking in tall grass. Check out Bulbapedia for greater detail.',
  })
  .input(v.object({ id: v.string() }))
  .output(EncounterMethodDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2EncounterCondition = os
  .route({
    method: 'GET',
    path: '/api/v2/encounter-condition/',
    tags: ['encounters'],
    summary: 'List encounter conditions',
    description:
      'Conditions which affect what pokemon might appear in the wild, e.g., day or night.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      q: v.optional(v.string()),
    }),
  )
  .output(PaginatedEncounterConditionSummaryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2EncounterConditionId = os
  .route({
    method: 'GET',
    path: '/api/v2/encounter-condition/{id}/',
    tags: ['encounters'],
    summary: 'Get encounter condition',
    description:
      'Conditions which affect what pokemon might appear in the wild, e.g., day or night.',
  })
  .input(v.object({ id: v.string() }))
  .output(EncounterConditionDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2EncounterConditionValue = os
  .route({
    method: 'GET',
    path: '/api/v2/encounter-condition-value/',
    tags: ['encounters'],
    summary: 'List encounter condition values',
    description:
      'Encounter condition values are the various states that an encounter condition can have, i.e., time of day can be either day or night.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      q: v.optional(v.string()),
    }),
  )
  .output(PaginatedEncounterConditionValueSummaryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2EncounterConditionValueId = os
  .route({
    method: 'GET',
    path: '/api/v2/encounter-condition-value/{id}/',
    tags: ['encounters'],
    summary: 'Get encounter condition value',
    description:
      'Encounter condition values are the various states that an encounter condition can have, i.e., time of day can be either day or night.',
  })
  .input(v.object({ id: v.string() }))
  .output(EncounterConditionValueDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2EvolutionChain = os
  .route({
    method: 'GET',
    path: '/api/v2/evolution-chain/',
    tags: ['evolution'],
    summary: 'List evolution chains',
    description:
      'Evolution chains are essentially family trees. They start with the lowest stage within a family and detail evolution conditions for each as well as Pokémon they can evolve into up through the hierarchy.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(PaginatedEvolutionChainSummaryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2EvolutionChainId = os
  .route({
    method: 'GET',
    path: '/api/v2/evolution-chain/{id}/',
    tags: ['evolution'],
    summary: 'Get evolution chain',
    description:
      'Evolution chains are essentially family trees. They start with the lowest stage within a family and detail evolution conditions for each as well as Pokémon they can evolve into up through the hierarchy.',
  })
  .input(v.object({ id: v.string() }))
  .output(EvolutionChainDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2EvolutionTrigger = os
  .route({
    method: 'GET',
    path: '/api/v2/evolution-trigger/',
    tags: ['evolution'],
    summary: 'List evolution triggers',
    description:
      'Evolution triggers are the events and conditions that cause a Pokémon to evolve. Check out [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Methods_of_evolution) for greater detail.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      q: v.optional(v.string()),
    }),
  )
  .output(PaginatedEvolutionTriggerSummaryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2EvolutionTriggerId = os
  .route({
    method: 'GET',
    path: '/api/v2/evolution-trigger/{id}/',
    tags: ['evolution'],
    summary: 'Get evolution trigger',
    description:
      'Evolution triggers are the events and conditions that cause a Pokémon to evolve. Check out [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Methods_of_evolution) for greater detail.',
  })
  .input(v.object({ id: v.string() }))
  .output(EvolutionTriggerDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2EvolutionVariable = os
  .route({
    method: 'GET',
    path: '/api/v2/evolution-variable/',
    tags: ['evolution'],
    summary: 'List evolution variables',
    description:
      'Evolution variables represent parameters (such as Encryption Constant and Personality Value) used in boolean expressions for form-branching evolutions. Check out [Bulbapedia](https://bulbapedia.bulbagarden.net/wiki/Personality_value) for greater detail.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      q: v.optional(v.string()),
    }),
  )
  .output(PaginatedEvolutionVariableSummaryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2EvolutionVariableId = os
  .route({
    method: 'GET',
    path: '/api/v2/evolution-variable/{id}/',
    tags: ['evolution'],
    summary: 'Get evolution variable',
    description:
      'Evolution variables represent parameters (such as Encryption Constant and Personality Value) used in boolean expressions for form-branching evolutions. Check out [Bulbapedia](https://bulbapedia.bulbagarden.net/wiki/Personality_value) for greater detail.',
  })
  .input(v.object({ id: v.string() }))
  .output(EvolutionVariableDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Generation = os
  .route({
    method: 'GET',
    path: '/api/v2/generation/',
    tags: ['games'],
    summary: 'List genrations',
    description:
      'A generation is a grouping of the Pokémon games that separates them based on the Pokémon they include. In each generation, a new set of Pokémon, Moves, Abilities and Types that did not exist in the previous generation are released.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      q: v.optional(v.string()),
    }),
  )
  .output(PaginatedGenerationSummaryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2GenerationId = os
  .route({
    method: 'GET',
    path: '/api/v2/generation/{id}/',
    tags: ['games'],
    summary: 'Get genration',
    description:
      'A generation is a grouping of the Pokémon games that separates them based on the Pokémon they include. In each generation, a new set of Pokémon, Moves, Abilities and Types that did not exist in the previous generation are released.',
  })
  .input(v.object({ id: v.string() }))
  .output(GenerationDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Gender = os
  .route({
    method: 'GET',
    path: '/api/v2/gender/',
    tags: ['pokemon'],
    summary: 'List genders',
    description:
      'Genders were introduced in Generation II for the purposes of breeding Pokémon but can also result in visual differences or even different evolutionary lines. Check out [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Gender) for greater detail.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      q: v.optional(v.string()),
    }),
  )
  .output(PaginatedGenderSummaryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2GenderId = os
  .route({
    method: 'GET',
    path: '/api/v2/gender/{id}/',
    tags: ['pokemon'],
    summary: 'Get gender',
    description:
      'Genders were introduced in Generation II for the purposes of breeding Pokémon but can also result in visual differences or even different evolutionary lines. Check out [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Gender) for greater detail.',
  })
  .input(v.object({ id: v.string() }))
  .output(GenderDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2GrowthRate = os
  .route({
    method: 'GET',
    path: '/api/v2/growth-rate/',
    tags: ['pokemon'],
    summary: 'List growth rates',
    description:
      'Growth rates are the speed with which Pokémon gain levels through experience. Check out [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Experience) for greater detail.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      q: v.optional(v.string()),
    }),
  )
  .output(PaginatedGrowthRateSummaryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2GrowthRateId = os
  .route({
    method: 'GET',
    path: '/api/v2/growth-rate/{id}/',
    tags: ['pokemon'],
    summary: 'Get growth rate',
    description:
      'Growth rates are the speed with which Pokémon gain levels through experience. Check out [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Experience) for greater detail.',
  })
  .input(v.object({ id: v.string() }))
  .output(GrowthRateDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Item = os
  .route({
    method: 'GET',
    path: '/api/v2/item/',
    tags: ['items'],
    summary: 'List items',
    description:
      'An item is an object in the games which the player can pick up, keep in their bag, and use in some manner. They have various uses, including healing, powering up, helping catch Pokémon, or to access a new area.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      q: v.optional(v.string()),
    }),
  )
  .output(PaginatedItemSummaryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ItemId = os
  .route({
    method: 'GET',
    path: '/api/v2/item/{id}/',
    tags: ['items'],
    summary: 'Get item',
    description:
      'An item is an object in the games which the player can pick up, keep in their bag, and use in some manner. They have various uses, including healing, powering up, helping catch Pokémon, or to access a new area.',
  })
  .input(v.object({ id: v.string() }))
  .output(ItemDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ItemCategory = os
  .route({
    method: 'GET',
    path: '/api/v2/item-category/',
    tags: ['items'],
    summary: 'List item categories',
    description: 'Item categories determine where items will be placed in the players bag.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      q: v.optional(v.string()),
    }),
  )
  .output(PaginatedItemCategorySummaryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ItemCategoryId = os
  .route({
    method: 'GET',
    path: '/api/v2/item-category/{id}/',
    tags: ['items'],
    summary: 'Get item category',
    description: 'Item categories determine where items will be placed in the players bag.',
  })
  .input(v.object({ id: v.string() }))
  .output(ItemCategoryDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ItemAttribute = os
  .route({
    method: 'GET',
    path: '/api/v2/item-attribute/',
    tags: ['items'],
    summary: 'List item attributes',
    description:
      'Item attributes define particular aspects of items, e.g."usable in battle" or "consumable".',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      q: v.optional(v.string()),
    }),
  )
  .output(PaginatedItemAttributeSummaryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ItemAttributeId = os
  .route({
    method: 'GET',
    path: '/api/v2/item-attribute/{id}/',
    tags: ['items'],
    summary: 'Get item attribute',
    description:
      'Item attributes define particular aspects of items, e.g."usable in battle" or "consumable".',
  })
  .input(v.object({ id: v.string() }))
  .output(ItemAttributeDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ItemFlingEffect = os
  .route({
    method: 'GET',
    path: '/api/v2/item-fling-effect/',
    tags: ['items'],
    summary: 'List item fling effects',
    description: 'The various effects of the move"Fling" when used with different items.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      q: v.optional(v.string()),
    }),
  )
  .output(PaginatedItemFlingEffectSummaryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ItemFlingEffectId = os
  .route({
    method: 'GET',
    path: '/api/v2/item-fling-effect/{id}/',
    tags: ['items'],
    summary: 'Get item fling effect',
    description: 'The various effects of the move"Fling" when used with different items.',
  })
  .input(v.object({ id: v.string() }))
  .output(ItemFlingEffectDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ItemPocket = os
  .route({
    method: 'GET',
    path: '/api/v2/item-pocket/',
    tags: ['items'],
    summary: 'List item pockets',
    description: 'Pockets within the players bag used for storing items by category.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      q: v.optional(v.string()),
    }),
  )
  .output(PaginatedItemPocketSummaryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ItemPocketId = os
  .route({
    method: 'GET',
    path: '/api/v2/item-pocket/{id}/',
    tags: ['items'],
    summary: 'Get item pocket',
    description: 'Pockets within the players bag used for storing items by category.',
  })
  .input(v.object({ id: v.string() }))
  .output(ItemPocketDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Currency = os
  .route({
    method: 'GET',
    path: '/api/v2/currency/',
    tags: ['items'],
    summary: 'List currencies',
    description: 'Currencies used to buy items.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      q: v.optional(v.string()),
    }),
  )
  .output(PaginatedCurrencySummaryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2CurrencyId = os
  .route({
    method: 'GET',
    path: '/api/v2/currency/{id}/',
    tags: ['items'],
    summary: 'Get currency',
    description: 'Currencies used to buy items.',
  })
  .input(v.object({ id: v.string() }))
  .output(CurrencyDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Language = os
  .route({
    method: 'GET',
    path: '/api/v2/language/',
    tags: ['utility'],
    summary: 'List languages',
    description: 'Languages for translations of API resource information.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      q: v.optional(v.string()),
    }),
  )
  .output(PaginatedLanguageSummaryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2LanguageId = os
  .route({
    method: 'GET',
    path: '/api/v2/language/{id}/',
    tags: ['utility'],
    summary: 'Get language',
    description: 'Languages for translations of API resource information.',
  })
  .input(v.object({ id: v.string() }))
  .output(LanguageDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Location = os
  .route({
    method: 'GET',
    path: '/api/v2/location/',
    tags: ['location'],
    summary: 'List locations',
    description:
      'Locations that can be visited within the games. Locations make up sizable portions of regions, like cities or routes.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      q: v.optional(v.string()),
    }),
  )
  .output(PaginatedLocationSummaryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2LocationId = os
  .route({
    method: 'GET',
    path: '/api/v2/location/{id}/',
    tags: ['location'],
    summary: 'Get location',
    description:
      'Locations that can be visited within the games. Locations make up sizable portions of regions, like cities or routes.',
  })
  .input(v.object({ id: v.string() }))
  .output(LocationDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2LocationArea = os
  .route({
    method: 'GET',
    path: '/api/v2/location-area/',
    tags: ['location'],
    summary: 'List location areas',
    description:
      'Location areas are sections of areas, such as floors in a building or cave. Each area has its own set of possible Pokémon encounters.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(PaginatedLocationAreaSummaryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2LocationAreaId = os
  .route({
    method: 'GET',
    path: '/api/v2/location-area/{id}/',
    tags: ['location'],
    summary: 'Get location area',
    description:
      'Location areas are sections of areas, such as floors in a building or cave. Each area has its own set of possible Pokémon encounters.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(LocationAreaDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Machine = os
  .route({
    method: 'GET',
    path: '/api/v2/machine/',
    tags: ['machines'],
    summary: 'List machines',
    description:
      'Machines are the representation of items that teach moves to Pokémon. They vary from version to version, so it is not certain that one specific TM or HM corresponds to a single Machine.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(PaginatedMachineSummaryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2MachineId = os
  .route({
    method: 'GET',
    path: '/api/v2/machine/{id}/',
    tags: ['machines'],
    summary: 'Get machine',
    description:
      'Machines are the representation of items that teach moves to Pokémon. They vary from version to version, so it is not certain that one specific TM or HM corresponds to a single Machine.',
  })
  .input(v.object({ id: v.string() }))
  .output(MachineDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Move = os
  .route({
    method: 'GET',
    path: '/api/v2/move/',
    tags: ['moves'],
    summary: 'List moves',
    description:
      'Moves are the skills of Pokémon in battle. In battle, a Pokémon uses one move each turn. Some moves (including those learned by Hidden Machine) can be used outside of battle as well, usually for the purpose of removing obstacles or exploring new areas.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      q: v.optional(v.string()),
    }),
  )
  .output(PaginatedMoveSummaryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2MoveId = os
  .route({
    method: 'GET',
    path: '/api/v2/move/{id}/',
    tags: ['moves'],
    summary: 'Get move',
    description:
      'Moves are the skills of Pokémon in battle. In battle, a Pokémon uses one move each turn. Some moves (including those learned by Hidden Machine) can be used outside of battle as well, usually for the purpose of removing obstacles or exploring new areas.',
  })
  .input(v.object({ id: v.string() }))
  .output(MoveDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2MoveAilment = os
  .route({
    method: 'GET',
    path: '/api/v2/move-ailment/',
    tags: ['moves'],
    summary: 'List move meta ailments',
    description:
      'Move Ailments are status conditions caused by moves used during battle. See [Bulbapedia](https://bulbapedia.bulbagarden.net/wiki/Status_condition) for greater detail.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      q: v.optional(v.string()),
    }),
  )
  .output(PaginatedMoveMetaAilmentSummaryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2MoveAilmentId = os
  .route({
    method: 'GET',
    path: '/api/v2/move-ailment/{id}/',
    tags: ['moves'],
    summary: 'Get move meta ailment',
    description:
      'Move Ailments are status conditions caused by moves used during battle. See [Bulbapedia](https://bulbapedia.bulbagarden.net/wiki/Status_condition) for greater detail.',
  })
  .input(v.object({ id: v.string() }))
  .output(MoveMetaAilmentDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2MoveBattleStyle = os
  .route({
    method: 'GET',
    path: '/api/v2/move-battle-style/',
    tags: ['moves'],
    summary: 'List move battle styles',
    description:
      'Styles of moves when used in the Battle Palace. See [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Battle_Frontier_(Generation_III)) for greater detail.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      q: v.optional(v.string()),
    }),
  )
  .output(PaginatedMoveBattleStyleSummaryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2MoveBattleStyleId = os
  .route({
    method: 'GET',
    path: '/api/v2/move-battle-style/{id}/',
    tags: ['moves'],
    summary: 'Get move battle style',
    description:
      'Styles of moves when used in the Battle Palace. See [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Battle_Frontier_(Generation_III)) for greater detail.',
  })
  .input(v.object({ id: v.string() }))
  .output(MoveBattleStyleDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2MoveCategory = os
  .route({
    method: 'GET',
    path: '/api/v2/move-category/',
    tags: ['moves'],
    summary: 'List move meta categories',
    description: 'Very general categories that loosely group move effects.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      q: v.optional(v.string()),
    }),
  )
  .output(PaginatedMoveMetaCategorySummaryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2MoveCategoryId = os
  .route({
    method: 'GET',
    path: '/api/v2/move-category/{id}/',
    tags: ['moves'],
    summary: 'Get move meta category',
    description: 'Very general categories that loosely group move effects.',
  })
  .input(v.object({ id: v.string() }))
  .output(MoveMetaCategoryDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2MoveDamageClass = os
  .route({
    method: 'GET',
    path: '/api/v2/move-damage-class/',
    tags: ['pokemon'],
    summary: 'List move damage classes',
    description: 'Damage classes moves can have, e.g. physical, special, or non-damaging.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      q: v.optional(v.string()),
    }),
  )
  .output(PaginatedMoveDamageClassSummaryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2MoveDamageClassId = os
  .route({
    method: 'GET',
    path: '/api/v2/move-damage-class/{id}/',
    tags: ['pokemon'],
    summary: 'Get move damage class',
    description: 'Damage classes moves can have, e.g. physical, special, or non-damaging.',
  })
  .input(v.object({ id: v.string() }))
  .output(MoveDamageClassDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2MoveLearnMethod = os
  .route({
    method: 'GET',
    path: '/api/v2/move-learn-method/',
    tags: ['moves'],
    summary: 'List move learn methods',
    description: 'Methods by which Pokémon can learn moves.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      q: v.optional(v.string()),
    }),
  )
  .output(PaginatedMoveLearnMethodSummaryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2MoveLearnMethodId = os
  .route({
    method: 'GET',
    path: '/api/v2/move-learn-method/{id}/',
    tags: ['moves'],
    summary: 'Get move learn method',
    description: 'Methods by which Pokémon can learn moves.',
  })
  .input(v.object({ id: v.string() }))
  .output(MoveLearnMethodDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2MoveTarget = os
  .route({
    method: 'GET',
    path: '/api/v2/move-target/',
    tags: ['moves'],
    summary: 'List move targets',
    description:
      'Targets moves can be directed at during battle. Targets can be Pokémon, environments or even other moves.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      q: v.optional(v.string()),
    }),
  )
  .output(PaginatedMoveTargetSummaryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2MoveTargetId = os
  .route({
    method: 'GET',
    path: '/api/v2/move-target/{id}/',
    tags: ['moves'],
    summary: 'Get move target',
    description:
      'Targets moves can be directed at during battle. Targets can be Pokémon, environments or even other moves.',
  })
  .input(v.object({ id: v.string() }))
  .output(MoveTargetDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Nature = os
  .route({
    method: 'GET',
    path: '/api/v2/nature/',
    tags: ['pokemon'],
    summary: 'List natures',
    description:
      "Natures influence how a Pokémon's stats grow. See [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Nature) for greater detail.",
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      q: v.optional(v.string()),
    }),
  )
  .output(PaginatedNatureSummaryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2NatureId = os
  .route({
    method: 'GET',
    path: '/api/v2/nature/{id}/',
    tags: ['pokemon'],
    summary: 'Get nature',
    description:
      "Natures influence how a Pokémon's stats grow. See [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Nature) for greater detail.",
  })
  .input(v.object({ id: v.string() }))
  .output(NatureDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2PalParkArea = os
  .route({
    method: 'GET',
    path: '/api/v2/pal-park-area/',
    tags: ['location'],
    summary: 'List pal park areas',
    description:
      "Areas used for grouping Pokémon encounters in Pal Park. They're like habitats that are specific to Pal Park.",
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      q: v.optional(v.string()),
    }),
  )
  .output(PaginatedPalParkAreaSummaryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2PalParkAreaId = os
  .route({
    method: 'GET',
    path: '/api/v2/pal-park-area/{id}/',
    tags: ['location'],
    summary: 'Get pal park area',
    description:
      "Areas used for grouping Pokémon encounters in Pal Park. They're like habitats that are specific to Pal Park.",
  })
  .input(v.object({ id: v.string() }))
  .output(PalParkAreaDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Pokedex = os
  .route({
    method: 'GET',
    path: '/api/v2/pokedex/',
    tags: ['games'],
    summary: 'List pokedex',
    description:
      'A Pokédex is a handheld electronic encyclopedia device; one which is capable of recording and retaining information of the various Pokémon in a given region with the exception of the national dex and some smaller dexes related to portions of a region. See [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Pokedex) for greater detail.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      q: v.optional(v.string()),
    }),
  )
  .output(PaginatedPokedexSummaryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2PokedexId = os
  .route({
    method: 'GET',
    path: '/api/v2/pokedex/{id}/',
    tags: ['games'],
    summary: 'Get pokedex',
    description:
      'A Pokédex is a handheld electronic encyclopedia device; one which is capable of recording and retaining information of the various Pokémon in a given region with the exception of the national dex and some smaller dexes related to portions of a region. See [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Pokedex) for greater detail.',
  })
  .input(v.object({ id: v.string() }))
  .output(PokedexDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Pokemon = os
  .route({
    method: 'GET',
    path: '/api/v2/pokemon/',
    tags: ['pokemon'],
    summary: 'List pokemon',
    description:
      'Pokémon are the creatures that inhabit the world of the Pokémon games. They can be caught using Pokéballs and trained by battling with other Pokémon. Each Pokémon belongs to a specific species but may take on a variant which makes it differ from other Pokémon of the same species, such as base stats, available abilities and typings. See [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Pok%C3%A9mon_(species)) for greater detail.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      q: v.optional(v.string()),
    }),
  )
  .output(PaginatedPokemonSummaryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2PokemonId = os
  .route({
    method: 'GET',
    path: '/api/v2/pokemon/{id}/',
    tags: ['pokemon'],
    summary: 'Get pokemon',
    description:
      'Pokémon are the creatures that inhabit the world of the Pokémon games. They can be caught using Pokéballs and trained by battling with other Pokémon. Each Pokémon belongs to a specific species but may take on a variant which makes it differ from other Pokémon of the same species, such as base stats, available abilities and typings. See [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Pok%C3%A9mon_(species)) for greater detail.',
  })
  .input(v.object({ id: v.string() }))
  .output(PokemonDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2PokemonColor = os
  .route({
    method: 'GET',
    path: '/api/v2/pokemon-color/',
    tags: ['pokemon'],
    summary: 'List pokemon colors',
    description:
      "Colors used for sorting Pokémon in a Pokédex. The color listed in the Pokédex is usually the color most apparent or covering each Pokémon's body. No orange category exists; Pokémon that are primarily orange are listed as red or brown.",
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      q: v.optional(v.string()),
    }),
  )
  .output(PaginatedPokemonColorSummaryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2PokemonColorId = os
  .route({
    method: 'GET',
    path: '/api/v2/pokemon-color/{id}/',
    tags: ['pokemon'],
    summary: 'Get pokemon color',
    description:
      "Colors used for sorting Pokémon in a Pokédex. The color listed in the Pokédex is usually the color most apparent or covering each Pokémon's body. No orange category exists; Pokémon that are primarily orange are listed as red or brown.",
  })
  .input(v.object({ id: v.string() }))
  .output(PokemonColorDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2PokemonForm = os
  .route({
    method: 'GET',
    path: '/api/v2/pokemon-form/',
    tags: ['pokemon'],
    summary: 'List pokemon forms',
    description:
      "Some Pokémon may appear in one of multiple, visually different forms. These differences are purely cosmetic. For variations within a Pokémon species, which do differ in more than just visuals, the 'Pokémon' entity is used to represent such a variety.",
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      q: v.optional(v.string()),
    }),
  )
  .output(PaginatedPokemonFormSummaryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2PokemonFormId = os
  .route({
    method: 'GET',
    path: '/api/v2/pokemon-form/{id}/',
    tags: ['pokemon'],
    summary: 'Get pokemon form',
    description:
      "Some Pokémon may appear in one of multiple, visually different forms. These differences are purely cosmetic. For variations within a Pokémon species, which do differ in more than just visuals, the 'Pokémon' entity is used to represent such a variety.",
  })
  .input(v.object({ id: v.string() }))
  .output(PokemonFormDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2PokemonHabitat = os
  .route({
    method: 'GET',
    path: '/api/v2/pokemon-habitat/',
    tags: ['pokemon'],
    summary: 'List pokemom habitas',
    description:
      'Habitats are generally different terrain Pokémon can be found in but can also be areas designated for rare or legendary Pokémon.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      q: v.optional(v.string()),
    }),
  )
  .output(PaginatedPokemonHabitatSummaryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2PokemonHabitatId = os
  .route({
    method: 'GET',
    path: '/api/v2/pokemon-habitat/{id}/',
    tags: ['pokemon'],
    summary: 'Get pokemom habita',
    description:
      'Habitats are generally different terrain Pokémon can be found in but can also be areas designated for rare or legendary Pokémon.',
  })
  .input(v.object({ id: v.string() }))
  .output(PokemonHabitatDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2PokemonShape = os
  .route({
    method: 'GET',
    path: '/api/v2/pokemon-shape/',
    tags: ['pokemon'],
    summary: 'List pokemon shapes',
    description: 'Shapes used for sorting Pokémon in a Pokédex.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      q: v.optional(v.string()),
    }),
  )
  .output(PaginatedPokemonShapeSummaryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2PokemonShapeId = os
  .route({
    method: 'GET',
    path: '/api/v2/pokemon-shape/{id}/',
    tags: ['pokemon'],
    summary: 'Get pokemon shape',
    description: 'Shapes used for sorting Pokémon in a Pokédex.',
  })
  .input(v.object({ id: v.string() }))
  .output(PokemonShapeDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2PokemonSpecies = os
  .route({
    method: 'GET',
    path: '/api/v2/pokemon-species/',
    tags: ['pokemon'],
    summary: 'List pokemon species',
    description:
      'A Pokémon Species forms the basis for at least one Pokémon. Attributes of a Pokémon species are shared across all varieties of Pokémon within the species. A good example is Wormadam; Wormadam is the species which can be found in three different varieties, Wormadam-Trash, Wormadam-Sandy and Wormadam-Plant.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      q: v.optional(v.string()),
    }),
  )
  .output(PaginatedPokemonSpeciesSummaryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2PokemonSpeciesId = os
  .route({
    method: 'GET',
    path: '/api/v2/pokemon-species/{id}/',
    tags: ['pokemon'],
    summary: 'Get pokemon species',
    description:
      'A Pokémon Species forms the basis for at least one Pokémon. Attributes of a Pokémon species are shared across all varieties of Pokémon within the species. A good example is Wormadam; Wormadam is the species which can be found in three different varieties, Wormadam-Trash, Wormadam-Sandy and Wormadam-Plant.',
  })
  .input(v.object({ id: v.string() }))
  .output(PokemonSpeciesDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2PokeathlonStat = os
  .route({
    method: 'GET',
    path: '/api/v2/pokeathlon-stat/',
    tags: ['pokemon'],
    summary: 'List pokeathlon stats',
    description:
      "Pokeathlon Stats are different attributes of a Pokémon's performance in Pokéathlons. In Pokéathlons, competitions happen on different courses; one for each of the different Pokéathlon stats. See [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Pok%C3%A9athlon) for greater detail.",
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      q: v.optional(v.string()),
    }),
  )
  .output(PaginatedPokeathlonStatSummaryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2PokeathlonStatId = os
  .route({
    method: 'GET',
    path: '/api/v2/pokeathlon-stat/{id}/',
    tags: ['pokemon'],
    summary: 'Get pokeathlon stat',
    description:
      "Pokeathlon Stats are different attributes of a Pokémon's performance in Pokéathlons. In Pokéathlons, competitions happen on different courses; one for each of the different Pokéathlon stats. See [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Pok%C3%A9athlon) for greater detail.",
  })
  .input(v.object({ id: v.string() }))
  .output(PokeathlonStatDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Region = os
  .route({
    method: 'GET',
    path: '/api/v2/region/',
    tags: ['location'],
    summary: 'List regions',
    description:
      'A region is an organized area of the Pokémon world. Most often, the main difference between regions is the species of Pokémon that can be encountered within them.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      q: v.optional(v.string()),
    }),
  )
  .output(PaginatedRegionSummaryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2RegionId = os
  .route({
    method: 'GET',
    path: '/api/v2/region/{id}/',
    tags: ['location'],
    summary: 'Get region',
    description:
      'A region is an organized area of the Pokémon world. Most often, the main difference between regions is the species of Pokémon that can be encountered within them.',
  })
  .input(v.object({ id: v.string() }))
  .output(RegionDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Stat = os
  .route({
    method: 'GET',
    path: '/api/v2/stat/',
    tags: ['pokemon'],
    summary: 'List stats',
    description:
      'Stats determine certain aspects of battles. Each Pokémon has a value for each stat which grows as they gain levels and can be altered momentarily by effects in battles.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      q: v.optional(v.string()),
    }),
  )
  .output(PaginatedStatSummaryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2StatId = os
  .route({
    method: 'GET',
    path: '/api/v2/stat/{id}/',
    tags: ['pokemon'],
    summary: 'Get stat',
    description:
      'Stats determine certain aspects of battles. Each Pokémon has a value for each stat which grows as they gain levels and can be altered momentarily by effects in battles.',
  })
  .input(v.object({ id: v.string() }))
  .output(StatDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2SuperContestEffect = os
  .route({
    method: 'GET',
    path: '/api/v2/super-contest-effect/',
    tags: ['contests'],
    summary: 'List super contest effects',
    description: 'Super contest effects refer to the effects of moves when used in super contests.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(PaginatedSuperContestEffectSummaryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2SuperContestEffectId = os
  .route({
    method: 'GET',
    path: '/api/v2/super-contest-effect/{id}/',
    tags: ['contests'],
    summary: 'Get super contest effect',
    description: 'Super contest effects refer to the effects of moves when used in super contests.',
  })
  .input(v.object({ id: v.string() }))
  .output(SuperContestEffectDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Type = os
  .route({
    method: 'GET',
    path: '/api/v2/type/',
    tags: ['pokemon'],
    summary: 'List types',
    description:
      'Types are properties for Pokémon and their moves. Each type has three properties: which types of Pokémon it is super effective against, which types of Pokémon it is not very effective against, and which types of Pokémon it is completely ineffective against.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      q: v.optional(v.string()),
    }),
  )
  .output(PaginatedTypeSummaryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TypeId = os
  .route({
    method: 'GET',
    path: '/api/v2/type/{id}/',
    tags: ['pokemon'],
    summary: 'Get types',
    description:
      'Types are properties for Pokémon and their moves. Each type has three properties: which types of Pokémon it is super effective against, which types of Pokémon it is not very effective against, and which types of Pokémon it is completely ineffective against.',
  })
  .input(v.object({ id: v.string() }))
  .output(TypeDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Version = os
  .route({
    method: 'GET',
    path: '/api/v2/version/',
    tags: ['games'],
    summary: 'List versions',
    description: 'Versions of the games, e.g., Red, Blue or Yellow.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      q: v.optional(v.string()),
    }),
  )
  .output(PaginatedVersionSummaryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2VersionId = os
  .route({
    method: 'GET',
    path: '/api/v2/version/{id}/',
    tags: ['games'],
    summary: 'Get version',
    description: 'Versions of the games, e.g., Red, Blue or Yellow.',
  })
  .input(v.object({ id: v.string() }))
  .output(VersionDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2VersionGroup = os
  .route({
    method: 'GET',
    path: '/api/v2/version-group/',
    tags: ['games'],
    summary: 'List version groups',
    description: 'Version groups categorize highly similar versions of the games.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      q: v.optional(v.string()),
    }),
  )
  .output(PaginatedVersionGroupSummaryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2VersionGroupId = os
  .route({
    method: 'GET',
    path: '/api/v2/version-group/{id}/',
    tags: ['games'],
    summary: 'Get version group',
    description: 'Version groups categorize highly similar versions of the games.',
  })
  .input(v.object({ id: v.string() }))
  .output(VersionGroupDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2PokemonPokemonIdEncounters = os
  .route({
    method: 'GET',
    path: '/api/v2/pokemon/{pokemon_id}/encounters',
    tags: ['encounters'],
    summary: 'Get pokemon encounter',
    description: 'Handles Pokemon Encounters as a sub-resource.',
  })
  .input(
    v.object({
      pokemon_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.array(PokemonEncounterResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
