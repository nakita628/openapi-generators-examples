import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
  getLineMetaDisruptionCategories: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineMetaModes: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesModeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineMetaServiceTypes: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineMetaSeverity: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesStatusSeveritySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineModeModes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ modes: Schema.Array(Schema.String) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesLineSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineModeModesDisruption: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ modes: Schema.Array(Schema.String) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesDisruptionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineModeModesRoute: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          modes: Schema.Array(Schema.String),
          serviceTypes: Schema.optionalKey(Schema.Array(Schema.Literals(['Regular', 'Night']))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesLineSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineModeModesStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          modes: Schema.Array(Schema.String),
          detail: Schema.optionalKey(Schema.Boolean),
          severityLevel: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesLineSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineRoute: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceTypes: Schema.optionalKey(Schema.Array(Schema.Literals(['Regular', 'Night']))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesLineSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineSearchQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          modes: Schema.optionalKey(Schema.Array(Schema.String)),
          serviceTypes: Schema.optionalKey(Schema.Array(Schema.Literals(['Regular', 'Night']))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TflApiPresentationEntitiesRouteSearchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineStatusSeverity: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ severity: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesLineSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineIds: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.Array(Schema.String) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesLineSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineIdsArrivalsStopPointId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.Array(Schema.String),
          stopPointId: Schema.String,
          direction: Schema.optionalKey(Schema.Literals(['inbound', 'outbound', 'all'])),
          destinationStationId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesPredictionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineIdsDisruption: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.Array(Schema.String) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesDisruptionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineIdsRoute: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.Array(Schema.String),
          serviceTypes: Schema.optionalKey(Schema.Array(Schema.Literals(['Regular', 'Night']))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesLineSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineIdsStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.Array(Schema.String),
          detail: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesLineSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineIdsStatusStartDateToEndDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.Array(Schema.String),
          detail: Schema.optionalKey(Schema.Boolean),
          startDate: Schema.String,
          endDate: Schema.String,
          'dateRange.startDate': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'dateRange.endDate': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          StartDate: Schema.String,
          EndDate: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesLineSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineIdRouteSequenceDirection: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          direction: Schema.Literals(['inbound', 'outbound', 'all']),
          serviceTypes: Schema.optionalKey(Schema.Array(Schema.Literals(['Regular', 'Night']))),
          excludeCrowding: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TflApiPresentationEntitiesRouteSequenceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineIdStopPoints: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          tflOperatedNationalRailStationsOnly: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesStopPointSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineIdTimetableFromStopPointId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fromStopPointId: Schema.String, id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TflApiPresentationEntitiesTimetableResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLineIdTimetableFromStopPointIdToToStopPointId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fromStopPointId: Schema.String,
          id: Schema.String,
          toStopPointId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TflApiPresentationEntitiesTimetableResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
