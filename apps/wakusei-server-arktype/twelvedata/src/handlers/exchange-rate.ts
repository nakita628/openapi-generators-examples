import { os } from '@orpc/server'
import { type } from 'arktype'
import { FormatEnumSchema, GetExchangeRate200ResponseSchema } from '../components'

export const getExchangeRate = os
  .route({
    method: 'GET',
    path: '/exchange_rate',
    tags: ['currencies'],
    summary: 'Exchange rate',
    description:
      'The exchange rate endpoint provides real-time exchange rates for specified currency pairs, including both forex and cryptocurrency. It returns the current exchange rate value between two currencies, allowing users to quickly access up-to-date conversion rates for financial transactions or market analysis.',
  })
  .input(
    type({
      symbol: type('string'),
      'date?': type('string'),
      'format?': FormatEnumSchema,
      'delimiter?': type('string'),
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'timezone?': type('string'),
    }),
  )
  .output(GetExchangeRate200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
