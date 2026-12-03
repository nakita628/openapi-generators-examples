import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      gameId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(BoxScoreSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
