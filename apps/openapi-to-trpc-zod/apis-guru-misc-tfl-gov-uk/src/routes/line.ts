import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  TflApiPresentationEntitiesDisruptionSchema,
  TflApiPresentationEntitiesLineSchema,
  TflApiPresentationEntitiesModeSchema,
  TflApiPresentationEntitiesPredictionSchema,
  TflApiPresentationEntitiesRouteSearchResponseSchema,
  TflApiPresentationEntitiesRouteSequenceSchema,
  TflApiPresentationEntitiesStatusSeveritySchema,
  TflApiPresentationEntitiesStopPointSchema,
  TflApiPresentationEntitiesTimetableResponseSchema,
} from '../components'

const t = initTRPC.create()

export const LineRouter = t.router({
  getLineMetaDisruptionCategories: t.procedure.output(z.array(z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLineMetaModes: t.procedure.output(z.array(TflApiPresentationEntitiesModeSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLineMetaServiceTypes: t.procedure.output(z.array(z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLineMetaSeverity: t.procedure
    .output(z.array(TflApiPresentationEntitiesStatusSeveritySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineModeModes: t.procedure
    .input(z.object({ modes: z.array(z.string()) }))
    .output(z.array(TflApiPresentationEntitiesLineSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineModeModesDisruption: t.procedure
    .input(z.object({ modes: z.array(z.string()) }))
    .output(z.array(TflApiPresentationEntitiesDisruptionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineModeModesRoute: t.procedure
    .input(
      z.object({
        modes: z.array(z.string()),
        serviceTypes: z.array(z.enum(['Regular', 'Night'])).exactOptional(),
      }),
    )
    .output(z.array(TflApiPresentationEntitiesLineSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineModeModesStatus: t.procedure
    .input(
      z.object({
        modes: z.array(z.string()),
        detail: z.boolean().exactOptional(),
        severityLevel: z.string().exactOptional(),
      }),
    )
    .output(z.array(TflApiPresentationEntitiesLineSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineRoute: t.procedure
    .input(z.object({ serviceTypes: z.array(z.enum(['Regular', 'Night'])).exactOptional() }))
    .output(z.array(TflApiPresentationEntitiesLineSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineSearchQuery: t.procedure
    .input(
      z.object({
        query: z.string(),
        modes: z.array(z.string()).exactOptional(),
        serviceTypes: z.array(z.enum(['Regular', 'Night'])).exactOptional(),
      }),
    )
    .output(TflApiPresentationEntitiesRouteSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineStatusSeverity: t.procedure
    .input(z.object({ severity: z.int32() }))
    .output(z.array(TflApiPresentationEntitiesLineSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineIds: t.procedure
    .input(z.object({ ids: z.array(z.string()) }))
    .output(z.array(TflApiPresentationEntitiesLineSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineIdsArrivalsStopPointId: t.procedure
    .input(
      z.object({
        ids: z.array(z.string()),
        stopPointId: z.string(),
        direction: z.enum(['inbound', 'outbound', 'all']).exactOptional(),
        destinationStationId: z.string().exactOptional(),
      }),
    )
    .output(z.array(TflApiPresentationEntitiesPredictionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineIdsDisruption: t.procedure
    .input(z.object({ ids: z.array(z.string()) }))
    .output(z.array(TflApiPresentationEntitiesDisruptionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineIdsRoute: t.procedure
    .input(
      z.object({
        ids: z.array(z.string()),
        serviceTypes: z.array(z.enum(['Regular', 'Night'])).exactOptional(),
      }),
    )
    .output(z.array(TflApiPresentationEntitiesLineSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineIdsStatus: t.procedure
    .input(z.object({ ids: z.array(z.string()), detail: z.boolean().exactOptional() }))
    .output(z.array(TflApiPresentationEntitiesLineSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineIdsStatusStartDateToEndDate: t.procedure
    .input(
      z.object({
        ids: z.array(z.string()),
        detail: z.boolean().exactOptional(),
        startDate: z.string(),
        endDate: z.string(),
        'dateRange.startDate': z.iso.datetime({ offset: true }).exactOptional(),
        'dateRange.endDate': z.iso.datetime({ offset: true }).exactOptional(),
        StartDate: z.string(),
        EndDate: z.string(),
      }),
    )
    .output(z.array(TflApiPresentationEntitiesLineSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineIdRouteSequenceDirection: t.procedure
    .input(
      z.object({
        id: z.string(),
        direction: z.enum(['inbound', 'outbound', 'all']),
        serviceTypes: z.array(z.enum(['Regular', 'Night'])).exactOptional(),
        excludeCrowding: z.boolean().exactOptional(),
      }),
    )
    .output(TflApiPresentationEntitiesRouteSequenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineIdStopPoints: t.procedure
    .input(
      z.object({
        id: z.string(),
        tflOperatedNationalRailStationsOnly: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(TflApiPresentationEntitiesStopPointSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineIdTimetableFromStopPointId: t.procedure
    .input(z.object({ fromStopPointId: z.string(), id: z.string() }))
    .output(TflApiPresentationEntitiesTimetableResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineIdTimetableFromStopPointIdToToStopPointId: t.procedure
    .input(z.object({ fromStopPointId: z.string(), id: z.string(), toStopPointId: z.string() }))
    .output(TflApiPresentationEntitiesTimetableResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
