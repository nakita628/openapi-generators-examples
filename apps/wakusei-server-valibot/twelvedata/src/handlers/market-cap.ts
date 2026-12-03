import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetMarketCap200ResponseSchema } from '../components'

export const getMarketCap = os
  .route({
    method: 'GET',
    path: '/market_cap',
    tags: ['fundamentals'],
    summary: 'Market capitalization',
    description:
      "The Market Capitalization History endpoint provides historical data on a company's market capitalization over a specified time period. It returns a time series of market cap values, allowing users to track changes in a company's market value.",
  })
  .input(
    v.object({
      symbol: v.optional(v.string()),
      figi: v.optional(v.string()),
      isin: v.optional(v.string()),
      cusip: v.optional(v.string()),
      exchange: v.optional(v.string()),
      mic_code: v.optional(v.string()),
      country: v.optional(v.string()),
      start_date: v.optional(v.string()),
      end_date: v.optional(v.string()),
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
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '10',
        ),
      ),
    }),
  )
  .output(GetMarketCap200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
