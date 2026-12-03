import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      gameId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(BoxScoreSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
