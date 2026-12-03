import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(PaginatedAbilitySummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AbilityId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(AbilityDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Berry: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(PaginatedBerrySummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BerryId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(BerryDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BerryFirmness: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(PaginatedBerryFirmnessSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BerryFirmnessId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(BerryFirmnessDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BerryFlavor: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(PaginatedBerryFlavorSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BerryFlavorId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(BerryFlavorDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Characteristic: t.procedure
    .input(z.object({ limit: z.int().exactOptional(), offset: z.int().exactOptional() }))
    .output(PaginatedCharacteristicSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CharacteristicId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(CharacteristicDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ContestType: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(PaginatedContestTypeSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ContestTypeId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ContestTypeDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ContestEffect: t.procedure
    .input(z.object({ limit: z.int().exactOptional(), offset: z.int().exactOptional() }))
    .output(PaginatedContestEffectSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ContestEffectId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ContestEffectDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EggGroup: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(PaginatedEggGroupSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EggGroupId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(EggGroupDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EncounterMethod: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(PaginatedEncounterMethodSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EncounterMethodId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(EncounterMethodDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EncounterCondition: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(PaginatedEncounterConditionSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EncounterConditionId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(EncounterConditionDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EncounterConditionValue: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(PaginatedEncounterConditionValueSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EncounterConditionValueId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(EncounterConditionValueDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EvolutionChain: t.procedure
    .input(z.object({ limit: z.int().exactOptional(), offset: z.int().exactOptional() }))
    .output(PaginatedEvolutionChainSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EvolutionChainId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(EvolutionChainDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EvolutionTrigger: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(PaginatedEvolutionTriggerSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EvolutionTriggerId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(EvolutionTriggerDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EvolutionVariable: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(PaginatedEvolutionVariableSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EvolutionVariableId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(EvolutionVariableDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Generation: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(PaginatedGenerationSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GenerationId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(GenerationDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Gender: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(PaginatedGenderSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GenderId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(GenderDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GrowthRate: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(PaginatedGrowthRateSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GrowthRateId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(GrowthRateDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Item: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(PaginatedItemSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ItemId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ItemDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ItemCategory: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(PaginatedItemCategorySummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ItemCategoryId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ItemCategoryDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ItemAttribute: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(PaginatedItemAttributeSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ItemAttributeId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ItemAttributeDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ItemFlingEffect: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(PaginatedItemFlingEffectSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ItemFlingEffectId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ItemFlingEffectDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ItemPocket: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(PaginatedItemPocketSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ItemPocketId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ItemPocketDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Currency: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(PaginatedCurrencySummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CurrencyId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(CurrencyDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Language: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(PaginatedLanguageSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2LanguageId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(LanguageDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Location: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(PaginatedLocationSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2LocationId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(LocationDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2LocationArea: t.procedure
    .input(z.object({ limit: z.int().exactOptional(), offset: z.int().exactOptional() }))
    .output(PaginatedLocationAreaSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2LocationAreaId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(LocationAreaDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Machine: t.procedure
    .input(z.object({ limit: z.int().exactOptional(), offset: z.int().exactOptional() }))
    .output(PaginatedMachineSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MachineId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(MachineDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Move: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(PaginatedMoveSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MoveId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(MoveDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MoveAilment: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(PaginatedMoveMetaAilmentSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MoveAilmentId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(MoveMetaAilmentDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MoveBattleStyle: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(PaginatedMoveBattleStyleSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MoveBattleStyleId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(MoveBattleStyleDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MoveCategory: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(PaginatedMoveMetaCategorySummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MoveCategoryId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(MoveMetaCategoryDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MoveDamageClass: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(PaginatedMoveDamageClassSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MoveDamageClassId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(MoveDamageClassDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MoveLearnMethod: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(PaginatedMoveLearnMethodSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MoveLearnMethodId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(MoveLearnMethodDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MoveTarget: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(PaginatedMoveTargetSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MoveTargetId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(MoveTargetDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Nature: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(PaginatedNatureSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2NatureId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(NatureDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PalParkArea: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(PaginatedPalParkAreaSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PalParkAreaId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(PalParkAreaDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Pokedex: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(PaginatedPokedexSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PokedexId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(PokedexDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Pokemon: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(PaginatedPokemonSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PokemonId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(PokemonDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PokemonColor: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(PaginatedPokemonColorSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PokemonColorId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(PokemonColorDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PokemonForm: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(PaginatedPokemonFormSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PokemonFormId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(PokemonFormDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PokemonHabitat: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(PaginatedPokemonHabitatSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PokemonHabitatId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(PokemonHabitatDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PokemonShape: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(PaginatedPokemonShapeSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PokemonShapeId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(PokemonShapeDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PokemonSpecies: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(PaginatedPokemonSpeciesSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PokemonSpeciesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(PokemonSpeciesDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PokeathlonStat: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(PaginatedPokeathlonStatSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PokeathlonStatId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(PokeathlonStatDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Region: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(PaginatedRegionSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RegionId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(RegionDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Stat: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(PaginatedStatSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2StatId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(StatDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SuperContestEffect: t.procedure
    .input(z.object({ limit: z.int().exactOptional(), offset: z.int().exactOptional() }))
    .output(PaginatedSuperContestEffectSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SuperContestEffectId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(SuperContestEffectDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Type: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(PaginatedTypeSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TypeId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(TypeDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Version: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(PaginatedVersionSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2VersionId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(VersionDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2VersionGroup: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(PaginatedVersionGroupSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2VersionGroupId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(VersionGroupDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PokemonPokemonIdEncounters: t.procedure
    .input(z.object({ pokemon_id: z.int() }))
    .output(z.array(PokemonEncounterResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
