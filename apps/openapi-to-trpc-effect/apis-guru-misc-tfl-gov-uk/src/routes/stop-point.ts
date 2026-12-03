import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stopTypes: Schema.Array(Schema.String),
          radius: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          useStopPointHierarchy: Schema.optionalKey(Schema.Boolean),
          modes: Schema.optionalKey(Schema.Array(Schema.String)),
          categories: Schema.optionalKey(Schema.Array(Schema.String)),
          returnLines: Schema.optionalKey(Schema.Boolean),
          'location.lat': Schema.Number,
          'location.lon': Schema.Number,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TflApiPresentationEntitiesStopPointsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointMetaCategories: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesStopPointCategorySchema)),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointMetaModes: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesModeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointMetaStopTypes: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointModeModes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          modes: Schema.Array(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TflApiPresentationEntitiesStopPointsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointModeModesDisruption: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          modes: Schema.Array(Schema.String),
          includeRouteBlockedStops: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesDisruptedPointSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          modes: Schema.optionalKey(Schema.Array(Schema.String)),
          faresOnly: Schema.optionalKey(Schema.Boolean),
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          lines: Schema.optionalKey(Schema.Array(Schema.String)),
          includeHubs: Schema.optionalKey(Schema.Boolean),
          tflOperatedNationalRailStationsOnly: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TflApiPresentationEntitiesSearchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointSearchQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          modes: Schema.optionalKey(Schema.Array(Schema.String)),
          faresOnly: Schema.optionalKey(Schema.Boolean),
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          lines: Schema.optionalKey(Schema.Array(Schema.String)),
          includeHubs: Schema.optionalKey(Schema.Boolean),
          tflOperatedNationalRailStationsOnly: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TflApiPresentationEntitiesSearchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointServiceTypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          lineIds: Schema.optionalKey(Schema.Array(Schema.String)),
          modes: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesLineServiceTypeSchema)),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointSmsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, output: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SystemObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointTypeTypes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ types: Schema.Array(Schema.String) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesStopPointSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointTypeTypesPagePage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          types: Schema.Array(Schema.String),
          page: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesStopPointSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointIds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.Array(Schema.String),
          includeCrowdingData: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesStopPointSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointIdsDisruption: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.Array(Schema.String),
          getFamily: Schema.optionalKey(Schema.Boolean),
          includeRouteBlockedStops: Schema.optionalKey(Schema.Boolean),
          flattenResponse: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesDisruptedPointSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointIdArrivalDepartures: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, lineIds: Schema.Array(Schema.String) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesArrivalDepartureSchema)),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointIdArrivals: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesPredictionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointIdCanReachOnLineLineId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          lineId: Schema.String,
          serviceTypes: Schema.optionalKey(Schema.Array(Schema.Literals(['Regular', 'Night']))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesStopPointSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointIdCrowdingLine: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          line: Schema.String,
          direction: Schema.Literals(['inbound', 'outbound', 'all']),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesStopPointSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointIdDirectionToToStopPointId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          toStopPointId: Schema.String,
          lineId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointIdRoute: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          serviceTypes: Schema.optionalKey(Schema.Array(Schema.Literals(['Regular', 'Night']))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(TflApiPresentationEntitiesStopPointRouteSectionSchema),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointIdPlaceTypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, placeTypes: Schema.Array(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesPlaceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointStopPointIdCarParks: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ stopPointId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesPlaceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopPointStopPointIdTaxiRanks: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ stopPointId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesPlaceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
