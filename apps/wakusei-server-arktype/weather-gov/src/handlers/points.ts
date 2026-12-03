import { os } from '@orpc/server'
import { type } from 'arktype'

export const getPointsLatitudeLongitude = os
  .route({
    method: 'GET',
    path: '/points/{latitude},{longitude}',
    description: 'Returns metadata about a given latitude/longitude point',
    successDescription: 'success',
  })
  .input(
    type({
      latitude: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= -90 & number <= 90 & number % 0.0001'),
      longitude: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= -180 & number <= 180 & number % 0.0001'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPointsLatitudeLongitudeRadio = os
  .route({
    method: 'GET',
    path: '/points/{latitude},{longitude}/radio',
    description: 'Returns NOAA Weather Radio broadcast script for a latitude/longitude point',
    successDescription: 'success',
  })
  .input(
    type({
      latitude: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= -90 & number <= 90 & number % 0.0001'),
      longitude: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= -180 & number <= 180 & number % 0.0001'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPointsLatitudeLongitudeStations = os
  .route({
    method: 'GET',
    path: '/points/{latitude},{longitude}/stations',
    description: 'Returns a list of observation stations for a given point',
    deprecated: true,
  })
  .input(
    type({
      latitude: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= -90 & number <= 90 & number % 0.0001'),
      longitude: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= -180 & number <= 180 & number % 0.0001'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
