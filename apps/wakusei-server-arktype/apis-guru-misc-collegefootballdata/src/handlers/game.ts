import { os } from '@orpc/server'
import { type } from 'arktype'
import { BoxScoreSchema } from '../components'

export const getGameBoxAdvanced = os
  .route({
    method: 'GET',
    path: '/game/box/advanced',
    tags: ['games'],
    summary: 'Advanced box scores',
    description: 'Get advanced box score data',
    successDescription: 'successful operation',
  })
  .input(
    type({
      gameId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(BoxScoreSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
