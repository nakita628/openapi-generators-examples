import { os } from '@orpc/server'
import { type } from 'arktype'

export const getTrafficCountsSegmentId = os
  .route({
    method: 'GET',
    path: '/traffic/counts/{segment_id}',
    tags: ['Traffic Count API'],
    summary: 'Vehicle Traffic Counts for Road Segment',
    description: 'Time of day, day of week, and side of street vehicle traffic counts.',
  })
  .input(
    type({
      segment_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTrafficRoadsNearestLatitudeLongitude = os
  .route({
    method: 'GET',
    path: '/traffic/roads/nearest/{latitude}/{longitude}',
    tags: ['Traffic Count API'],
    summary: 'Fetch Nearest Road Segments',
    description: 'For given latitude and longitude, find `n` nearest road segments',
  })
  .input(
    type({
      latitude: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      longitude: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      n: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
