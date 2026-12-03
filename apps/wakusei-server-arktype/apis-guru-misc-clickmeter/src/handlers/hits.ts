import { os } from '@orpc/server'
import { type } from 'arktype'
import { ApiCoreDtoClickStreamHitListPageSchema } from '../components'

export const getHits = os
  .route({
    method: 'GET',
    path: '/hits',
    tags: ['Hits'],
    summary: 'Retrieve the list of events related to this account.',
  })
  .input(
    type({
      timeframe: type(
        "'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'custom'",
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'offset?': type('string'),
      'fromDay?': type('string'),
      'toDay?': type('string'),
      'filter?': type("'spiders' | 'uniques' | 'nonuniques' | 'conversions'"),
    }),
  )
  .output(ApiCoreDtoClickStreamHitListPageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
