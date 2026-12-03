import { os } from '@orpc/server'
import { type } from 'arktype'

export const postStatsIncrementField = os
  .route({
    method: 'POST',
    path: '/stats/increment/{field}',
    tags: ['stats: Find marketplace statistics'],
    summary: 'Increments a statistics field',
    description: 'increment a statistics field',
    successStatus: 201,
  })
  .input(
    type({
      field: type('string'),
      appId: type('string'),
      'userId?': type('string'),
      'value?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'date?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatsSeriesPeriodFields = os
  .route({
    method: 'GET',
    path: '/stats/series/{period}/{fields}',
    tags: ['stats: Find marketplace statistics'],
    summary: 'Return a timeseries for a particular field',
    description:
      'Return a timeseries nested array containing date and value. Example: [[1406520000000,2],[1406606400000,34],[1406692800000,245],...]',
  })
  .input(
    type({
      period: type("'day' | 'month'"),
      fields: type('string'),
      'start?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'end?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'query?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatsTotal = os
  .route({
    method: 'GET',
    path: '/stats/total',
    tags: ['stats: Find marketplace statistics'],
    summary: 'Returns the total number of events for a particular field.',
  })
  .input(
    type({
      fields: type('string'),
      'query?': type('string'),
      'start?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'end?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
