import { os } from '@orpc/server'
import { type } from 'arktype'

export const getReviewsFormat = os
  .route({ method: 'GET', path: '/reviews.{format}', summary: 'Reviews' })
  .input(
    type({
      format: type("'json' | 'jsonp'"),
      'isbn?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'title?': type('string'),
      'author?': type('string'),
      'api-key?': type('string'),
    }),
  )
  .output(
    type({
      'copyright?': 'string',
      'num_results?': 'number.integer',
      'results?': type(
        type({
          'book_author?': 'string',
          'book_title?': 'string',
          'byline?': 'string',
          'isbn13?': 'string[]',
          'publication_dt?': 'string',
          'summary?': 'string',
          'url?': 'string',
        }),
      ).array(),
      'status?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
