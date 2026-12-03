import { os } from '@orpc/server'
import { type } from 'arktype'
import { FormatEnumSchema, GetCommodities200ResponseSchema } from '../components'

export const getCommodities = os
  .route({
    method: 'GET',
    path: '/commodities',
    tags: ['reference_data'],
    summary: 'Commodities',
    description:
      'The commodities endpoint provides a daily updated list of available commodity pairs, across precious metals, livestock, softs, grains, etc.',
  })
  .input(
    type({
      'symbol?': type('string'),
      'category?': type('string'),
      'format?': FormatEnumSchema,
      'delimiter?': type('string'),
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(GetCommodities200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
