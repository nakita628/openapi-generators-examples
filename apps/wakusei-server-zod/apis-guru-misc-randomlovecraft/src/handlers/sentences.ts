import { os } from '@orpc/server'
import * as z from 'zod'
import { SentenceSchema } from '../components'

export const getSentences = os
  .route({ method: 'GET', path: '/sentences', tags: ['Sentences'], summary: 'A random sentence' })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(100),
        )
        .default(1)
        .exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(SentenceSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSentencesId = os
  .route({
    method: 'GET',
    path: '/sentences/{id}',
    tags: ['Sentences'],
    summary: 'A specific sentence',
  })
  .input(z.object({ id: z.string() }))
  .output(z.object({ data: SentenceSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
