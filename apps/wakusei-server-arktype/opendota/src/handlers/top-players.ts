import { os } from '@orpc/server'
import { type } from 'arktype'

export const getTopPlayers = os
  .route({
    method: 'GET',
    path: '/topPlayers',
    tags: ['top players'],
    summary: 'GET /topPlayers',
    description: 'Get list of highly ranked players',
    successDescription: 'Success',
  })
  .input(
    type({
      'turbo?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
