import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { BookSchema, SentenceSchema } from './components'

export const contract = {
  getBooks: oc
    .route({ method: 'GET', path: '/books', tags: ['Books'], summary: 'List all books' })
    .output(v.partial(v.object({ data: v.array(BookSchema) }))),
  getBooksIdSentences: oc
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
    .output(v.partial(v.object({ data: v.array(SentenceSchema) }))),
  getSentences: oc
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
    .output(v.partial(v.object({ data: v.array(SentenceSchema) }))),
  getSentencesId: oc
    .route({
      method: 'GET',
      path: '/sentences/{id}',
      tags: ['Sentences'],
      summary: 'A specific sentence',
    })
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: SentenceSchema }))),
}
