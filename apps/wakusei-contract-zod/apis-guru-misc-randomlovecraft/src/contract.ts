import { oc } from '@orpc/contract'
import * as z from 'zod'
import { BookSchema, SentenceSchema } from './components'

export const contract = {
  getBooks: oc
    .route({ method: 'GET', path: '/books', tags: ['Books'], summary: 'List all books' })
    .output(z.object({ data: z.array(BookSchema).exactOptional() })),
  getBooksIdSentences: oc
    .route({
      method: 'GET',
      path: '/books/{id}/sentences',
      tags: ['Sentences'],
      summary: 'Random sentences from a specific book',
    })
    .input(
      z.object({
        id: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .default(1)
          .exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(SentenceSchema).exactOptional() })),
  getSentences: oc
    .route({ method: 'GET', path: '/sentences', tags: ['Sentences'], summary: 'A random sentence' })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .default(1)
          .exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(SentenceSchema).exactOptional() })),
  getSentencesId: oc
    .route({
      method: 'GET',
      path: '/sentences/{id}',
      tags: ['Sentences'],
      summary: 'A specific sentence',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: SentenceSchema.exactOptional() })),
}
