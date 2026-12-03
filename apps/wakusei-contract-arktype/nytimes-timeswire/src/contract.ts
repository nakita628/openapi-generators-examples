import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { ArticleSchema } from './components'

export const contract = {
  getContentJson: oc
    .route({ method: 'GET', path: '/content.json', successDescription: 'An array of Articles' })
    .input(type({ url: type('string') }))
    .output(
      type({
        'copyright?': 'string',
        'num_results?': 'number.integer',
        'results?': type(ArticleSchema).array(),
        'status?': 'string',
      }),
    ),
  getContentSourceSectionJson: oc
    .route({
      method: 'GET',
      path: '/content/{source}/{section}.json',
      successDescription: 'An array of Articles',
    })
    .input(
      type({
        source: type("'all' | 'nyt' | 'iht'"),
        section: type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        'copyright?': 'string',
        'num_results?': 'number.integer',
        'results?': type(ArticleSchema).array(),
        'status?': 'string',
      }),
    ),
  getContentSourceSectionTimePeriodJson: oc
    .route({
      method: 'GET',
      path: '/content/{source}/{section}/{time-period}.json',
      successDescription: 'An array of Articles',
    })
    .input(
      type({
        source: type("'all' | 'nyt' | 'iht'"),
        section: type('string'),
        'time-period': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        'copyright?': 'string',
        'num_results?': 'number.integer',
        'results?': type(ArticleSchema).array(),
        'status?': 'string',
      }),
    ),
}
