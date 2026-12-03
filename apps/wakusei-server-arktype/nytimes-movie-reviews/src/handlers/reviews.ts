import { os } from '@orpc/server'
import { type } from 'arktype'
import { MovieSchema } from '../components'

export const getReviewsSearchJson = os
  .route({ method: 'GET', path: '/reviews/search.json', successDescription: 'An array of Movies' })
  .input(
    type({
      'query?': type('string'),
      'critics-pick?': type("'Y' | 'N'"),
      'reviewer?': type('string'),
      'publication-date?': type('string'),
      'opening-date?': type('string'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'order?': type('string'),
    }),
  )
  .output(
    type({
      'copyright?': 'string',
      'num_results?': 'number.integer',
      'results?': type(MovieSchema).array(),
      'status?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReviewsResourceTypeJson = os
  .route({
    method: 'GET',
    path: '/reviews/{resource-type}.json',
    successDescription: 'An array of Movies',
  })
  .input(
    type({
      'resource-type': type("'all' | 'picks'"),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'order?': type("'by-title' | 'by-publication-date' | 'by-opening-date'"),
    }),
  )
  .output(
    type({
      'copyright?': 'string',
      'num_results?': 'number.integer',
      'results?': type(MovieSchema).array(),
      'status?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
