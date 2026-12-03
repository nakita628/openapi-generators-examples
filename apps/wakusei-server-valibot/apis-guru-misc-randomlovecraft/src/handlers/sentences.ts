import { os } from '@orpc/server'
import * as v from 'valibot'
import { SentenceSchema } from '../components'

export const getSentences = os
  .route({ method: 'GET', path: '/sentences', tags: ['Sentences'], summary: 'A random sentence' })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(100),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: v.array(SentenceSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSentencesId = os
  .route({
    method: 'GET',
    path: '/sentences/{id}',
    tags: ['Sentences'],
    summary: 'A specific sentence',
  })
  .input(v.object({ id: v.string() }))
  .output(v.partial(v.object({ data: SentenceSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
