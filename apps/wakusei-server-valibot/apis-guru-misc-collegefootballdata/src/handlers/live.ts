import { os } from '@orpc/server'
import * as v from 'valibot'
import { LivePlayByPlaySchema } from '../components'

export const getLivePlays = os
  .route({
    method: 'GET',
    path: '/live/plays',
    tags: ['plays'],
    summary: 'Live metrics and PBP (Patreon only)',
    description: 'Get live metrics and PBP',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(LivePlayByPlaySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
