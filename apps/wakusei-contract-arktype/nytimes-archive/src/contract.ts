import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { DocSchema } from './components'

export const contract = {
  getYearMonthJson: oc
    .route({
      method: 'GET',
      path: '/{year}/{month}.json',
      tags: ['Archive'],
      summary: 'Archive API',
      description:
        'The Archive API provides lists of NYT articles by month going back to 1851.  Simply pass in the year and month you want and it returns a JSON object with all articles for that month.\n',
      successDescription: 'The docs requested.',
    })
    .input(
      type({
        year: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1851 & number.integer <= 2030',
          ),
        month: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 12',
          ),
      }),
    )
    .output(
      type({
        'response?': type({
          'docs?': type(DocSchema).array(),
          'meta?': type({
            'hits?': 'number.integer',
            'offset?': 'number.integer',
            'time?': 'number.integer',
          }),
        }),
      }),
    ),
}
