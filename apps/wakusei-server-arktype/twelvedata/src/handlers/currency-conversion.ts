import { os } from '@orpc/server'
import { type } from 'arktype'
import { FormatEnumSchema, GetCurrencyConversion200ResponseSchema } from '../components'

export const getCurrencyConversion = os
  .route({
    method: 'GET',
    path: '/currency_conversion',
    tags: ['currencies'],
    summary: 'Currency conversion',
    description:
      'The currency conversion endpoint provides real-time exchange rates and calculates the converted amount for specified currency pairs, including both forex and cryptocurrencies. This endpoint is useful for obtaining up-to-date conversion values between two currencies, facilitating tasks such as financial reporting, e-commerce transactions, and travel budgeting.',
  })
  .input(
    type({
      symbol: type('string'),
      amount: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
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
  .output(GetCurrencyConversion200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
