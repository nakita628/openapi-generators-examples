import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV2Meta: t.procedure.output(PokeapiMetaResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2Ability: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          q: v.string(),
        }),
      ),
    )
    .output(PaginatedAbilitySummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AbilityId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(AbilityDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Berry: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          q: v.string(),
        }),
      ),
    )
    .output(PaginatedBerrySummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BerryId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(BerryDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BerryFirmness: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          q: v.string(),
        }),
      ),
    )
    .output(PaginatedBerryFirmnessSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BerryFirmnessId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(BerryFirmnessDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BerryFlavor: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          q: v.string(),
        }),
      ),
    )
    .output(PaginatedBerryFlavorSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BerryFlavorId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(BerryFlavorDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Characteristic: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(PaginatedCharacteristicSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CharacteristicId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(CharacteristicDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ContestType: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          q: v.string(),
        }),
      ),
    )
    .output(PaginatedContestTypeSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ContestTypeId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ContestTypeDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ContestEffect: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(PaginatedContestEffectSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ContestEffectId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ContestEffectDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EggGroup: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          q: v.string(),
        }),
      ),
    )
    .output(PaginatedEggGroupSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EggGroupId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(EggGroupDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EncounterMethod: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          q: v.string(),
        }),
      ),
    )
    .output(PaginatedEncounterMethodSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EncounterMethodId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(EncounterMethodDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EncounterCondition: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          q: v.string(),
        }),
      ),
    )
    .output(PaginatedEncounterConditionSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EncounterConditionId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(EncounterConditionDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EncounterConditionValue: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          q: v.string(),
        }),
      ),
    )
    .output(PaginatedEncounterConditionValueSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EncounterConditionValueId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(EncounterConditionValueDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EvolutionChain: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(PaginatedEvolutionChainSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EvolutionChainId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(EvolutionChainDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EvolutionTrigger: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          q: v.string(),
        }),
      ),
    )
    .output(PaginatedEvolutionTriggerSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EvolutionTriggerId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(EvolutionTriggerDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EvolutionVariable: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          q: v.string(),
        }),
      ),
    )
    .output(PaginatedEvolutionVariableSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EvolutionVariableId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(EvolutionVariableDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Generation: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          q: v.string(),
        }),
      ),
    )
    .output(PaginatedGenerationSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GenerationId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(GenerationDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Gender: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          q: v.string(),
        }),
      ),
    )
    .output(PaginatedGenderSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GenderId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(GenderDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GrowthRate: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          q: v.string(),
        }),
      ),
    )
    .output(PaginatedGrowthRateSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GrowthRateId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(GrowthRateDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Item: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          q: v.string(),
        }),
      ),
    )
    .output(PaginatedItemSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ItemId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ItemDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ItemCategory: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          q: v.string(),
        }),
      ),
    )
    .output(PaginatedItemCategorySummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ItemCategoryId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ItemCategoryDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ItemAttribute: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          q: v.string(),
        }),
      ),
    )
    .output(PaginatedItemAttributeSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ItemAttributeId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ItemAttributeDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ItemFlingEffect: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          q: v.string(),
        }),
      ),
    )
    .output(PaginatedItemFlingEffectSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ItemFlingEffectId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ItemFlingEffectDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ItemPocket: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          q: v.string(),
        }),
      ),
    )
    .output(PaginatedItemPocketSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ItemPocketId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ItemPocketDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Currency: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          q: v.string(),
        }),
      ),
    )
    .output(PaginatedCurrencySummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CurrencyId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(CurrencyDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Language: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          q: v.string(),
        }),
      ),
    )
    .output(PaginatedLanguageSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2LanguageId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(LanguageDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Location: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          q: v.string(),
        }),
      ),
    )
    .output(PaginatedLocationSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2LocationId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(LocationDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2LocationArea: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(PaginatedLocationAreaSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2LocationAreaId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(LocationAreaDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Machine: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(PaginatedMachineSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MachineId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(MachineDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Move: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          q: v.string(),
        }),
      ),
    )
    .output(PaginatedMoveSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MoveId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(MoveDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MoveAilment: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          q: v.string(),
        }),
      ),
    )
    .output(PaginatedMoveMetaAilmentSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MoveAilmentId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(MoveMetaAilmentDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MoveBattleStyle: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          q: v.string(),
        }),
      ),
    )
    .output(PaginatedMoveBattleStyleSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MoveBattleStyleId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(MoveBattleStyleDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MoveCategory: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          q: v.string(),
        }),
      ),
    )
    .output(PaginatedMoveMetaCategorySummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MoveCategoryId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(MoveMetaCategoryDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MoveDamageClass: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          q: v.string(),
        }),
      ),
    )
    .output(PaginatedMoveDamageClassSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MoveDamageClassId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(MoveDamageClassDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MoveLearnMethod: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          q: v.string(),
        }),
      ),
    )
    .output(PaginatedMoveLearnMethodSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MoveLearnMethodId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(MoveLearnMethodDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MoveTarget: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          q: v.string(),
        }),
      ),
    )
    .output(PaginatedMoveTargetSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MoveTargetId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(MoveTargetDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Nature: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          q: v.string(),
        }),
      ),
    )
    .output(PaginatedNatureSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2NatureId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(NatureDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PalParkArea: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          q: v.string(),
        }),
      ),
    )
    .output(PaginatedPalParkAreaSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PalParkAreaId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(PalParkAreaDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Pokedex: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          q: v.string(),
        }),
      ),
    )
    .output(PaginatedPokedexSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PokedexId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(PokedexDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Pokemon: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          q: v.string(),
        }),
      ),
    )
    .output(PaginatedPokemonSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PokemonId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(PokemonDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PokemonColor: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          q: v.string(),
        }),
      ),
    )
    .output(PaginatedPokemonColorSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PokemonColorId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(PokemonColorDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PokemonForm: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          q: v.string(),
        }),
      ),
    )
    .output(PaginatedPokemonFormSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PokemonFormId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(PokemonFormDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PokemonHabitat: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          q: v.string(),
        }),
      ),
    )
    .output(PaginatedPokemonHabitatSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PokemonHabitatId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(PokemonHabitatDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PokemonShape: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          q: v.string(),
        }),
      ),
    )
    .output(PaginatedPokemonShapeSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PokemonShapeId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(PokemonShapeDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PokemonSpecies: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          q: v.string(),
        }),
      ),
    )
    .output(PaginatedPokemonSpeciesSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PokemonSpeciesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(PokemonSpeciesDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PokeathlonStat: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          q: v.string(),
        }),
      ),
    )
    .output(PaginatedPokeathlonStatSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PokeathlonStatId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(PokeathlonStatDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Region: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          q: v.string(),
        }),
      ),
    )
    .output(PaginatedRegionSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RegionId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(RegionDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Stat: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          q: v.string(),
        }),
      ),
    )
    .output(PaginatedStatSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2StatId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(StatDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SuperContestEffect: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(PaginatedSuperContestEffectSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SuperContestEffectId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(SuperContestEffectDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Type: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          q: v.string(),
        }),
      ),
    )
    .output(PaginatedTypeSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TypeId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TypeDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Version: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          q: v.string(),
        }),
      ),
    )
    .output(PaginatedVersionSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2VersionId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(VersionDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2VersionGroup: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          q: v.string(),
        }),
      ),
    )
    .output(PaginatedVersionGroupSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2VersionGroupId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(VersionGroupDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PokemonPokemonIdEncounters: t.procedure
    .input(v.object({ pokemon_id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(PokemonEncounterResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
