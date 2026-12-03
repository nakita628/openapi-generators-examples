import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  Gridpoint12hForecastGeoJsonSchema,
  GridpointForecastUnitsSchema,
  GridpointGeoJsonSchema,
  GridpointHourlyForecastGeoJsonSchema,
  NWSForecastOfficeIdSchema,
  ObservationStationCollectionGeoJsonSchema,
} from '../components'

const t = initTRPC.create()

export const gridpointsRouter = t.router({
  getGridpointsWfoXY: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          wfo: NWSForecastOfficeIdSchema,
          x: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          y: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GridpointGeoJsonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGridpointsWfoXYForecast: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          wfo: NWSForecastOfficeIdSchema,
          x: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          y: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          units: Schema.optionalKey(GridpointForecastUnitsSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Gridpoint12hForecastGeoJsonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGridpointsWfoXYForecastHourly: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          wfo: NWSForecastOfficeIdSchema,
          x: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          y: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          units: Schema.optionalKey(GridpointForecastUnitsSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GridpointHourlyForecastGeoJsonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGridpointsWfoXYStations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          wfo: NWSForecastOfficeIdSchema,
          x: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          y: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(500))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ObservationStationCollectionGeoJsonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
