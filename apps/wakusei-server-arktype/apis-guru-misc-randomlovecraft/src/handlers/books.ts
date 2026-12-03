import { os } from '@orpc/server'
import { type } from 'arktype'
import { BookSchema, SentenceSchema } from '../components'

export const getBooks = os
  .route({ method: 'GET', path: '/books', tags: ['Books'], summary: 'List all books' })
  .output(type({ 'data?': type(BookSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBooksIdSentences = os
  .route({
    method: 'GET',
    path: '/books/{id}/sentences',
    tags: ['Sentences'],
    summary: 'Random sentences from a specific book',
  })
  .input(
    type({
      id: type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 100'),
    }),
  )
  .output(type({ 'data?': type(SentenceSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
