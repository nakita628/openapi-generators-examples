import { os } from '@orpc/server'
import * as v from 'valibot'
import { GridpointForecastUnitsSchema, NWSForecastOfficeIdSchema } from '../components'

export const getGridpointsWfoXY = os
  .route({
    method: 'GET',
    path: '/gridpoints/{wfo}/{x},{y}',
    description: 'Returns raw numerical forecast data for a 2.5km grid area',
    successDescription: 'Gridpoint forecast data',
  })
  .input(
    v.object({
      wfo: NWSForecastOfficeIdSchema,
      x: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      y: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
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
    v.object({
      wfo: NWSForecastOfficeIdSchema,
      x: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      y: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      units: v.optional(GridpointForecastUnitsSchema),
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
    v.object({
      wfo: NWSForecastOfficeIdSchema,
      x: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      y: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      units: v.optional(GridpointForecastUnitsSchema),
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
    v.object({
      wfo: NWSForecastOfficeIdSchema,
      x: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      y: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '500',
          ),
          v.metadata({ default: 500 }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
