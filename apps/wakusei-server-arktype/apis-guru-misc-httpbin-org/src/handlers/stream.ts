import { os } from '@orpc/server'
import { type } from 'arktype'

export const getStreamN = os
  .route({
    method: 'GET',
    path: '/stream/{n}',
    tags: ['Dynamic data'],
    summary: 'Stream n JSON responses',
    successDescription: 'Streamed JSON responses.',
  })
  .input(
    type({
      n: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
