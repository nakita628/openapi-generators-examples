import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      turbo: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
