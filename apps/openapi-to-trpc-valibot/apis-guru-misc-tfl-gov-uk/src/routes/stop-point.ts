import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  SystemObjectSchema,
  TflApiPresentationEntitiesArrivalDepartureSchema,
  TflApiPresentationEntitiesDisruptedPointSchema,
  TflApiPresentationEntitiesLineServiceTypeSchema,
  TflApiPresentationEntitiesModeSchema,
  TflApiPresentationEntitiesPlaceSchema,
  TflApiPresentationEntitiesPredictionSchema,
  TflApiPresentationEntitiesSearchResponseSchema,
  TflApiPresentationEntitiesStopPointCategorySchema,
  TflApiPresentationEntitiesStopPointRouteSectionSchema,
  TflApiPresentationEntitiesStopPointSchema,
  TflApiPresentationEntitiesStopPointsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const StopPointRouter = t.router({
  getStopPoint: t.procedure
    .input(
      v.object({
        stopTypes: v.array(v.string()),
        radius: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        useStopPointHierarchy: v.optional(v.boolean()),
        modes: v.optional(v.array(v.string())),
        categories: v.optional(v.array(v.string())),
        returnLines: v.optional(v.boolean()),
        'location.lat': v.number(),
        'location.lon': v.number(),
      }),
    )
    .output(TflApiPresentationEntitiesStopPointsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointMetaCategories: t.procedure
    .output(v.array(TflApiPresentationEntitiesStopPointCategorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointMetaModes: t.procedure
    .output(v.array(TflApiPresentationEntitiesModeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointMetaStopTypes: t.procedure.output(v.array(v.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getStopPointModeModes: t.procedure
    .input(
      v.object({
        modes: v.array(v.string()),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(TflApiPresentationEntitiesStopPointsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointModeModesDisruption: t.procedure
    .input(
      v.object({ modes: v.array(v.string()), includeRouteBlockedStops: v.optional(v.boolean()) }),
    )
    .output(v.array(TflApiPresentationEntitiesDisruptedPointSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointSearch: t.procedure
    .input(
      v.object({
        query: v.string(),
        modes: v.optional(v.array(v.string())),
        faresOnly: v.optional(v.boolean()),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        lines: v.optional(v.array(v.string())),
        includeHubs: v.optional(v.boolean()),
        tflOperatedNationalRailStationsOnly: v.optional(v.boolean()),
      }),
    )
    .output(TflApiPresentationEntitiesSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointSearchQuery: t.procedure
    .input(
      v.object({
        query: v.string(),
        modes: v.optional(v.array(v.string())),
        faresOnly: v.optional(v.boolean()),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        lines: v.optional(v.array(v.string())),
        includeHubs: v.optional(v.boolean()),
        tflOperatedNationalRailStationsOnly: v.optional(v.boolean()),
      }),
    )
    .output(TflApiPresentationEntitiesSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointServiceTypes: t.procedure
    .input(
      v.object({
        id: v.string(),
        lineIds: v.optional(v.array(v.string())),
        modes: v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(TflApiPresentationEntitiesLineServiceTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointSmsId: t.procedure
    .input(v.object({ id: v.string(), output: v.optional(v.string()) }))
    .output(SystemObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointTypeTypes: t.procedure
    .input(v.object({ types: v.array(v.string()) }))
    .output(v.array(TflApiPresentationEntitiesStopPointSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointTypeTypesPagePage: t.procedure
    .input(
      v.object({
        types: v.array(v.string()),
        page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(v.array(TflApiPresentationEntitiesStopPointSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointIds: t.procedure
    .input(v.object({ ids: v.array(v.string()), includeCrowdingData: v.optional(v.boolean()) }))
    .output(v.array(TflApiPresentationEntitiesStopPointSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointIdsDisruption: t.procedure
    .input(
      v.object({
        ids: v.array(v.string()),
        getFamily: v.optional(v.boolean()),
        includeRouteBlockedStops: v.optional(v.boolean()),
        flattenResponse: v.optional(v.boolean()),
      }),
    )
    .output(v.array(TflApiPresentationEntitiesDisruptedPointSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointIdArrivalDepartures: t.procedure
    .input(v.object({ id: v.string(), lineIds: v.array(v.string()) }))
    .output(v.array(TflApiPresentationEntitiesArrivalDepartureSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointIdArrivals: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.array(TflApiPresentationEntitiesPredictionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointIdCanReachOnLineLineId: t.procedure
    .input(
      v.object({
        id: v.string(),
        lineId: v.string(),
        serviceTypes: v.optional(v.array(v.picklist(['Regular', 'Night']))),
      }),
    )
    .output(v.array(TflApiPresentationEntitiesStopPointSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointIdCrowdingLine: t.procedure
    .input(
      v.object({
        id: v.string(),
        line: v.string(),
        direction: v.picklist(['inbound', 'outbound', 'all']),
      }),
    )
    .output(v.array(TflApiPresentationEntitiesStopPointSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointIdDirectionToToStopPointId: t.procedure
    .input(v.object({ id: v.string(), toStopPointId: v.string(), lineId: v.optional(v.string()) }))
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointIdRoute: t.procedure
    .input(
      v.object({
        id: v.string(),
        serviceTypes: v.optional(v.array(v.picklist(['Regular', 'Night']))),
      }),
    )
    .output(v.array(TflApiPresentationEntitiesStopPointRouteSectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointIdPlaceTypes: t.procedure
    .input(v.object({ id: v.string(), placeTypes: v.array(v.string()) }))
    .output(v.array(TflApiPresentationEntitiesPlaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointStopPointIdCarParks: t.procedure
    .input(v.object({ stopPointId: v.string() }))
    .output(v.array(TflApiPresentationEntitiesPlaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointStopPointIdTaxiRanks: t.procedure
    .input(v.object({ stopPointId: v.string() }))
    .output(v.array(TflApiPresentationEntitiesPlaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
