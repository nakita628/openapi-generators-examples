import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { EventSchema } from './components'

export const contract = {
  getQueryJson: oc
    .route({
      method: 'GET',
      path: '/query.json',
      tags: ['Events'],
      summary: 'Geographic API',
      description: 'Geographic API',
      successDescription: 'An array of events',
    })
    .input(
      type({
        'name?': type('string'),
        'latitude?': type('string'),
        'longitude?': type('string'),
        'elevation?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sw?': type('string'),
        'query?': type('string'),
        'filter?': type('string'),
        'date_range?': type('string'),
        'facets?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 1'),
        'sort?': type('string'),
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
    .output(type({ 'results?': type(EventSchema).array() })),
}
