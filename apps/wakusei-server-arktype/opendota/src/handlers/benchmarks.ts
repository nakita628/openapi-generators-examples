import { os } from '@orpc/server'
import { type } from 'arktype'

export const getBenchmarks = os
  .route({
    method: 'GET',
    path: '/benchmarks',
    tags: ['benchmarks'],
    summary: 'GET /benchmarks',
    description: 'Benchmarks of average stat values for a hero',
    successDescription: 'Success',
  })
  .input(
    type({
      hero_id: type('string'),
      'bracket?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'role?': type("'core' | 'support'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
