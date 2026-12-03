import { os } from '@orpc/server'
import { type } from 'arktype'
import { ApiCoreResponsesEntitiesResponseApiCoreDtoClickStreamHitSchema } from '../components'

export const getClickstream = os
  .route({
    method: 'GET',
    path: '/clickstream',
    tags: ['ClickStream'],
    summary: 'Retrieve the latest list of events of this account. Limited to last 100.',
  })
  .input(
    type({
      'group?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'datapoint?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'conversion?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'filter?': type("'' | 'spiders' | 'uniques' | 'nonuniques' | 'conversions'"),
    }),
  )
  .output(ApiCoreResponsesEntitiesResponseApiCoreDtoClickStreamHitSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
