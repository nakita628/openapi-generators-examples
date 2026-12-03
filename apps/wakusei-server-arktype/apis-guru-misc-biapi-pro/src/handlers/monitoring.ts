import { os } from '@orpc/server'
import { type } from 'arktype'

export const getMonitoring = os
  .route({
    method: 'GET',
    path: '/monitoring',
    tags: ['Administration'],
    summary: 'get performances stats on this instance',
    successDescription: 'standard HTTP response',
  })
  .input(
    type({
      'period?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
