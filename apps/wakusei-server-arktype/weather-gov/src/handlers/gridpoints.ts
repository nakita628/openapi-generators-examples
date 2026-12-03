import { os } from '@orpc/server'
import { type } from 'arktype'
import { GridpointForecastUnitsSchema, NWSForecastOfficeIdSchema } from '../components'

export const getGridpointsWfoXY = os
  .route({
    method: 'GET',
    path: '/gridpoints/{wfo}/{x},{y}',
    description: 'Returns raw numerical forecast data for a 2.5km grid area',
    successDescription: 'Gridpoint forecast data',
  })
  .input(
    type({
      wfo: NWSForecastOfficeIdSchema,
      x: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      y: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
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
    type({
      wfo: NWSForecastOfficeIdSchema,
      x: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      y: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'units?': GridpointForecastUnitsSchema,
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
    type({
      wfo: NWSForecastOfficeIdSchema,
      x: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      y: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'units?': GridpointForecastUnitsSchema,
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
    type({
      wfo: NWSForecastOfficeIdSchema,
      x: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      y: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
