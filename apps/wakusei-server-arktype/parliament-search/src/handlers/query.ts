import { os } from '@orpc/server'
import { type } from 'arktype'

export const getQuery = os
  .route({
    method: 'GET',
    path: '/query',
    tags: ['Query'],
    summary: 'Search results',
    successDescription: 'Search results',
  })
  .input(
    type({
      q: type('string'),
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'subdomains?': type('string'),
      'inUrlPrefixes?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
