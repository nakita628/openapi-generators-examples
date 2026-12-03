import { os } from '@orpc/server'
import { type } from 'arktype'
import { TypeaheadResponseSchema } from '../components'

export const getTypeahead = os
  .route({
    method: 'GET',
    path: '/typeahead',
    tags: ['Search API'],
    summary: 'Typeahead search',
    description: 'Suggest search terms, podcast genres, and podcasts.',
  })
  .input(
    type({
      q: type('string'),
      'show_podcasts?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
      'show_genres?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
      'safe_mode?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
    }),
  )
  .output(TypeaheadResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
