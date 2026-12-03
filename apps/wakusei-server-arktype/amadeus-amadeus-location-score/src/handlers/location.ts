import { os } from '@orpc/server'
import { type } from 'arktype'

export const getLocationAnalyticsCategoryRatedAreas = os
  .route({
    method: 'GET',
    path: '/location/analytics/category-rated-areas',
    tags: ['category-rated-areas'],
    summary: 'GET category rated areas',
    successDescription: 'Successful Reply',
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
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
