import { os } from '@orpc/server'
import * as v from 'valibot'
import { BookSchema, SentenceSchema } from '../components'

export const getBooks = os
  .route({ method: 'GET', path: '/books', tags: ['Books'], summary: 'List all books' })
  .output(v.partial(v.object({ data: v.array(BookSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBooksIdSentences = os
  .route({
    method: 'GET',
    path: '/books/{id}/sentences',
    tags: ['Sentences'],
    summary: 'Random sentences from a specific book',
  })
  .input(
    v.object({
      id: v.string(),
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
