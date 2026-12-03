import { os } from '@orpc/server'
import { type } from 'arktype'
import { FormatEnumSchema, GetForexPairs200ResponseSchema } from '../components'

export const getForexPairs = os
  .route({
    method: 'GET',
    path: '/forex_pairs',
    tags: ['reference_data'],
    summary: 'Forex pairs',
    description:
      'The forex pairs endpoint provides a comprehensive list of all available foreign exchange currency pairs. It returns an array of forex pairs, which is updated daily.',
  })
  .input(
    type({
      'symbol?': type('string'),
      'currency_base?': type('string'),
      'currency_quote?': type('string'),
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
  .output(GetForexPairs200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
