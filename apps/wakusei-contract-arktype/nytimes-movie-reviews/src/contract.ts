import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { CriticSchema, MovieSchema } from './components'

export const contract = {
  getCriticsResourceTypeJson: oc
    .route({
      method: 'GET',
      path: '/critics/{resource-type}.json',
      successDescription: 'An array of Movie Critics',
    })
    .input(type({ 'resource-type': type('string') }))
    .output(
      type({
        'copyright?': 'string',
        'num_results?': 'number.integer',
        'results?': type(CriticSchema).array(),
        'status?': 'string',
      }),
    ),
  getReviewsSearchJson: oc
    .route({
      method: 'GET',
      path: '/reviews/search.json',
      successDescription: 'An array of Movies',
    })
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
    ),
  getReviewsResourceTypeJson: oc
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
    ),
}
