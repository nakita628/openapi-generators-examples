import { os } from '@orpc/server'
import * as z from 'zod'
import { BookSchema, SentenceSchema } from '../components'

export const getBooks = os
  .route({ method: 'GET', path: '/books', tags: ['Books'], summary: 'List all books' })
  .output(z.object({ data: z.array(BookSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBooksIdSentences = os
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(100),
        )
        .default(1)
        .exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(SentenceSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
