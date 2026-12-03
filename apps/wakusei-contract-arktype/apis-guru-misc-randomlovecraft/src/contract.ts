import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { BookSchema, SentenceSchema } from './components'

export const contract = {
  getBooks: oc
    .route({ method: 'GET', path: '/books', tags: ['Books'], summary: 'List all books' })
    .output(type({ 'data?': type(BookSchema).array() })),
  getBooksIdSentences: oc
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
    .output(type({ 'data?': type(SentenceSchema).array() })),
  getSentences: oc
    .route({ method: 'GET', path: '/sentences', tags: ['Sentences'], summary: 'A random sentence' })
    .input(
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 100'),
      }),
    )
    .output(type({ 'data?': type(SentenceSchema).array() })),
  getSentencesId: oc
    .route({
      method: 'GET',
      path: '/sentences/{id}',
      tags: ['Sentences'],
      summary: 'A specific sentence',
    })
    .input(type({ id: type('string') }))
    .output(type({ 'data?': SentenceSchema })),
}
