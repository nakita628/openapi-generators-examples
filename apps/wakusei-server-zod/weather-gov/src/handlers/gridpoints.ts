import { os } from '@orpc/server'
import * as z from 'zod'
import { GridpointForecastUnitsSchema, NWSForecastOfficeIdSchema } from '../components'

export const getGridpointsWfoXY = os
  .route({
    method: 'GET',
    path: '/gridpoints/{wfo}/{x},{y}',
    description: 'Returns raw numerical forecast data for a 2.5km grid area',
    successDescription: 'Gridpoint forecast data',
  })
  .input(
    z.object({
      wfo: NWSForecastOfficeIdSchema,
      x: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      ),
      y: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGridpointsWfoXYForecast = os
  .route({
    method: 'GET',
    path: '/gridpoints/{wfo}/{x},{y}/forecast',
    description: 'Returns a textual forecast for a 2.5km grid area',
    successDescription: 'A forecast for a gridpoint.',
  })
  .input(
    z.object({
      wfo: NWSForecastOfficeIdSchema,
      x: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      ),
      y: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      ),
      units: GridpointForecastUnitsSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGridpointsWfoXYForecastHourly = os
  .route({
    method: 'GET',
    path: '/gridpoints/{wfo}/{x},{y}/forecast/hourly',
    description: 'Returns a textual hourly forecast for a 2.5km grid area',
    successDescription: 'A forecast for a gridpoint.',
  })
  .input(
    z.object({
      wfo: NWSForecastOfficeIdSchema,
      x: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      ),
      y: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      ),
      units: GridpointForecastUnitsSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGridpointsWfoXYStations = os
  .route({
    method: 'GET',
    path: '/gridpoints/{wfo}/{x},{y}/stations',
    description: 'Returns a list of observation stations usable for a given 2.5km grid area',
    successDescription: 'A collection of observation stations.',
  })
  .input(
    z.object({
      wfo: NWSForecastOfficeIdSchema,
      x: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      ),
      y: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      ),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(500)
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
