import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        wfo: NWSForecastOfficeIdSchema,
        x: v.pipe(v.number(), v.integer(), v.minValue(0)),
        y: v.pipe(v.number(), v.integer(), v.minValue(0)),
      }),
    )
    .output(GridpointGeoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGridpointsWfoXYForecast: t.procedure
    .input(
      v.object({
        wfo: NWSForecastOfficeIdSchema,
        x: v.pipe(v.number(), v.integer(), v.minValue(0)),
        y: v.pipe(v.number(), v.integer(), v.minValue(0)),
        units: v.optional(GridpointForecastUnitsSchema),
      }),
    )
    .output(Gridpoint12hForecastGeoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGridpointsWfoXYForecastHourly: t.procedure
    .input(
      v.object({
        wfo: NWSForecastOfficeIdSchema,
        x: v.pipe(v.number(), v.integer(), v.minValue(0)),
        y: v.pipe(v.number(), v.integer(), v.minValue(0)),
        units: v.optional(GridpointForecastUnitsSchema),
      }),
    )
    .output(GridpointHourlyForecastGeoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGridpointsWfoXYStations: t.procedure
    .input(
      v.object({
        wfo: NWSForecastOfficeIdSchema,
        x: v.pipe(v.number(), v.integer(), v.minValue(0)),
        y: v.pipe(v.number(), v.integer(), v.minValue(0)),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)), 500),
      }),
    )
    .output(ObservationStationCollectionGeoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
