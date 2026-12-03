import { os } from '@orpc/server'
import { type } from 'arktype'
import { FormatEnumSchema, GetCryptocurrencies200ResponseSchema } from '../components'

export const getCryptocurrencies = os
  .route({
    method: 'GET',
    path: '/cryptocurrencies',
    tags: ['reference_data'],
    summary: 'Cryptocurrency pairs',
    description:
      'The cryptocurrencies endpoint provides a daily updated list of all available cryptos. It returns an array containing detailed information about each cryptocurrency, including its symbol, name, and other relevant identifiers. This endpoint is useful for retrieving a comprehensive catalog of cryptocurrencies for applications that require up-to-date market listings or need to display available crypto assets to users.',
  })
  .input(
    type({
      'symbol?': type('string'),
      'exchange?': type('string'),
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
  .output(GetCryptocurrencies200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
