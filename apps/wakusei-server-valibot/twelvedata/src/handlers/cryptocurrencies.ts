import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      symbol: v.optional(v.string()),
      exchange: v.optional(v.string()),
      currency_base: v.optional(v.string()),
      currency_quote: v.optional(v.string()),
      format: v.optional(FormatEnumSchema),
      delimiter: v.optional(v.optional(v.string(), ';')),
      page: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '1',
        ),
      ),
      outputsize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
  )
  .output(GetCryptocurrencies200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
