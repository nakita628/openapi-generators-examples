import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ wfo: NWSForecastOfficeIdSchema, x: z.int().min(0), y: z.int().min(0) }))
    .output(GridpointGeoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGridpointsWfoXYForecast: t.procedure
    .input(
      z.object({
        wfo: NWSForecastOfficeIdSchema,
        x: z.int().min(0),
        y: z.int().min(0),
        units: GridpointForecastUnitsSchema.exactOptional(),
      }),
    )
    .output(Gridpoint12hForecastGeoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGridpointsWfoXYForecastHourly: t.procedure
    .input(
      z.object({
        wfo: NWSForecastOfficeIdSchema,
        x: z.int().min(0),
        y: z.int().min(0),
        units: GridpointForecastUnitsSchema.exactOptional(),
      }),
    )
    .output(GridpointHourlyForecastGeoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGridpointsWfoXYStations: t.procedure
    .input(
      z.object({
        wfo: NWSForecastOfficeIdSchema,
        x: z.int().min(0),
        y: z.int().min(0),
        limit: z.int().min(1).max(500).default(500).exactOptional(),
      }),
    )
    .output(ObservationStationCollectionGeoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
