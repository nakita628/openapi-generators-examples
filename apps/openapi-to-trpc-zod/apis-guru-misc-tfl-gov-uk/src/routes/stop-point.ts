import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        stopTypes: z.array(z.string()),
        radius: z.int32().exactOptional(),
        useStopPointHierarchy: z.boolean().exactOptional(),
        modes: z.array(z.string()).exactOptional(),
        categories: z.array(z.string()).exactOptional(),
        returnLines: z.boolean().exactOptional(),
        'location.lat': z.number(),
        'location.lon': z.number(),
      }),
    )
    .output(TflApiPresentationEntitiesStopPointsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointMetaCategories: t.procedure
    .output(z.array(TflApiPresentationEntitiesStopPointCategorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointMetaModes: t.procedure
    .output(z.array(TflApiPresentationEntitiesModeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointMetaStopTypes: t.procedure.output(z.array(z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getStopPointModeModes: t.procedure
    .input(z.object({ modes: z.array(z.string()), page: z.int32().exactOptional() }))
    .output(TflApiPresentationEntitiesStopPointsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointModeModesDisruption: t.procedure
    .input(
      z.object({
        modes: z.array(z.string()),
        includeRouteBlockedStops: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(TflApiPresentationEntitiesDisruptedPointSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointSearch: t.procedure
    .input(
      z.object({
        query: z.string(),
        modes: z.array(z.string()).exactOptional(),
        faresOnly: z.boolean().exactOptional(),
        maxResults: z.int32().exactOptional(),
        lines: z.array(z.string()).exactOptional(),
        includeHubs: z.boolean().exactOptional(),
        tflOperatedNationalRailStationsOnly: z.boolean().exactOptional(),
      }),
    )
    .output(TflApiPresentationEntitiesSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointSearchQuery: t.procedure
    .input(
      z.object({
        query: z.string(),
        modes: z.array(z.string()).exactOptional(),
        faresOnly: z.boolean().exactOptional(),
        maxResults: z.int32().exactOptional(),
        lines: z.array(z.string()).exactOptional(),
        includeHubs: z.boolean().exactOptional(),
        tflOperatedNationalRailStationsOnly: z.boolean().exactOptional(),
      }),
    )
    .output(TflApiPresentationEntitiesSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointServiceTypes: t.procedure
    .input(
      z.object({
        id: z.string(),
        lineIds: z.array(z.string()).exactOptional(),
        modes: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TflApiPresentationEntitiesLineServiceTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointSmsId: t.procedure
    .input(z.object({ id: z.string(), output: z.string().exactOptional() }))
    .output(SystemObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointTypeTypes: t.procedure
    .input(z.object({ types: z.array(z.string()) }))
    .output(z.array(TflApiPresentationEntitiesStopPointSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointTypeTypesPagePage: t.procedure
    .input(z.object({ types: z.array(z.string()), page: z.int32() }))
    .output(z.array(TflApiPresentationEntitiesStopPointSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointIds: t.procedure
    .input(z.object({ ids: z.array(z.string()), includeCrowdingData: z.boolean().exactOptional() }))
    .output(z.array(TflApiPresentationEntitiesStopPointSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointIdsDisruption: t.procedure
    .input(
      z.object({
        ids: z.array(z.string()),
        getFamily: z.boolean().exactOptional(),
        includeRouteBlockedStops: z.boolean().exactOptional(),
        flattenResponse: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(TflApiPresentationEntitiesDisruptedPointSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointIdArrivalDepartures: t.procedure
    .input(z.object({ id: z.string(), lineIds: z.array(z.string()) }))
    .output(z.array(TflApiPresentationEntitiesArrivalDepartureSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointIdArrivals: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.array(TflApiPresentationEntitiesPredictionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointIdCanReachOnLineLineId: t.procedure
    .input(
      z.object({
        id: z.string(),
        lineId: z.string(),
        serviceTypes: z.array(z.enum(['Regular', 'Night'])).exactOptional(),
      }),
    )
    .output(z.array(TflApiPresentationEntitiesStopPointSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointIdCrowdingLine: t.procedure
    .input(
      z.object({
        id: z.string(),
        line: z.string(),
        direction: z.enum(['inbound', 'outbound', 'all']),
      }),
    )
    .output(z.array(TflApiPresentationEntitiesStopPointSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointIdDirectionToToStopPointId: t.procedure
    .input(
      z.object({ id: z.string(), toStopPointId: z.string(), lineId: z.string().exactOptional() }),
    )
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointIdRoute: t.procedure
    .input(
      z.object({
        id: z.string(),
        serviceTypes: z.array(z.enum(['Regular', 'Night'])).exactOptional(),
      }),
    )
    .output(z.array(TflApiPresentationEntitiesStopPointRouteSectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointIdPlaceTypes: t.procedure
    .input(z.object({ id: z.string(), placeTypes: z.array(z.string()) }))
    .output(z.array(TflApiPresentationEntitiesPlaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointStopPointIdCarParks: t.procedure
    .input(z.object({ stopPointId: z.string() }))
    .output(z.array(TflApiPresentationEntitiesPlaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointStopPointIdTaxiRanks: t.procedure
    .input(z.object({ stopPointId: z.string() }))
    .output(z.array(TflApiPresentationEntitiesPlaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
