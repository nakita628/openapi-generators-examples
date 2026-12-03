import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
  getLineMetaDisruptionCategories: t.procedure.output(v.array(v.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLineMetaModes: t.procedure.output(v.array(TflApiPresentationEntitiesModeSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLineMetaServiceTypes: t.procedure.output(v.array(v.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLineMetaSeverity: t.procedure
    .output(v.array(TflApiPresentationEntitiesStatusSeveritySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineModeModes: t.procedure
    .input(v.object({ modes: v.array(v.string()) }))
    .output(v.array(TflApiPresentationEntitiesLineSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineModeModesDisruption: t.procedure
    .input(v.object({ modes: v.array(v.string()) }))
    .output(v.array(TflApiPresentationEntitiesDisruptionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineModeModesRoute: t.procedure
    .input(
      v.object({
        modes: v.array(v.string()),
        serviceTypes: v.optional(v.array(v.picklist(['Regular', 'Night']))),
      }),
    )
    .output(v.array(TflApiPresentationEntitiesLineSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineModeModesStatus: t.procedure
    .input(
      v.object({
        modes: v.array(v.string()),
        detail: v.optional(v.boolean()),
        severityLevel: v.optional(v.string()),
      }),
    )
    .output(v.array(TflApiPresentationEntitiesLineSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineRoute: t.procedure
    .input(v.partial(v.object({ serviceTypes: v.array(v.picklist(['Regular', 'Night'])) })))
    .output(v.array(TflApiPresentationEntitiesLineSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineSearchQuery: t.procedure
    .input(
      v.object({
        query: v.string(),
        modes: v.optional(v.array(v.string())),
        serviceTypes: v.optional(v.array(v.picklist(['Regular', 'Night']))),
      }),
    )
    .output(TflApiPresentationEntitiesRouteSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineStatusSeverity: t.procedure
    .input(
      v.object({
        severity: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(v.array(TflApiPresentationEntitiesLineSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineIds: t.procedure
    .input(v.object({ ids: v.array(v.string()) }))
    .output(v.array(TflApiPresentationEntitiesLineSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineIdsArrivalsStopPointId: t.procedure
    .input(
      v.object({
        ids: v.array(v.string()),
        stopPointId: v.string(),
        direction: v.optional(v.picklist(['inbound', 'outbound', 'all'])),
        destinationStationId: v.optional(v.string()),
      }),
    )
    .output(v.array(TflApiPresentationEntitiesPredictionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineIdsDisruption: t.procedure
    .input(v.object({ ids: v.array(v.string()) }))
    .output(v.array(TflApiPresentationEntitiesDisruptionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineIdsRoute: t.procedure
    .input(
      v.object({
        ids: v.array(v.string()),
        serviceTypes: v.optional(v.array(v.picklist(['Regular', 'Night']))),
      }),
    )
    .output(v.array(TflApiPresentationEntitiesLineSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineIdsStatus: t.procedure
    .input(v.object({ ids: v.array(v.string()), detail: v.optional(v.boolean()) }))
    .output(v.array(TflApiPresentationEntitiesLineSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineIdsStatusStartDateToEndDate: t.procedure
    .input(
      v.object({
        ids: v.array(v.string()),
        detail: v.optional(v.boolean()),
        startDate: v.string(),
        endDate: v.string(),
        'dateRange.startDate': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'dateRange.endDate': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        StartDate: v.string(),
        EndDate: v.string(),
      }),
    )
    .output(v.array(TflApiPresentationEntitiesLineSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineIdRouteSequenceDirection: t.procedure
    .input(
      v.object({
        id: v.string(),
        direction: v.picklist(['inbound', 'outbound', 'all']),
        serviceTypes: v.optional(v.array(v.picklist(['Regular', 'Night']))),
        excludeCrowding: v.optional(v.boolean()),
      }),
    )
    .output(TflApiPresentationEntitiesRouteSequenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineIdStopPoints: t.procedure
    .input(
      v.object({ id: v.string(), tflOperatedNationalRailStationsOnly: v.optional(v.boolean()) }),
    )
    .output(v.array(TflApiPresentationEntitiesStopPointSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineIdTimetableFromStopPointId: t.procedure
    .input(v.object({ fromStopPointId: v.string(), id: v.string() }))
    .output(TflApiPresentationEntitiesTimetableResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineIdTimetableFromStopPointIdToToStopPointId: t.procedure
    .input(v.object({ fromStopPointId: v.string(), id: v.string(), toStopPointId: v.string() }))
    .output(TflApiPresentationEntitiesTimetableResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
