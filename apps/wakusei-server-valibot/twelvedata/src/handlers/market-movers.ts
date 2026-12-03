import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DirectionEnumSchema,
  MarketEnumSchema,
  MarketMoversResponseBodySchema,
} from '../components'

export const getMarketMoversMarket = os
  .route({
    method: 'GET',
    path: '/market_movers/{market}',
    tags: ['market_data'],
    summary: 'Market movers',
    description:
      "The market movers endpoint provides a ranked list of the top-gaining and losing assets for the current trading day. It returns detailed data on the highest percentage price increases and decreases since the previous day's close. This endpoint supports international equities, forex, and cryptocurrencies, enabling users to quickly identify significant market movements across various asset classes.",
  })
  .input(
    v.object({
      market: MarketEnumSchema,
      direction: v.optional(DirectionEnumSchema),
      outputsize: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(50n),
          ),
          '30',
        ),
      ),
      country: v.optional(v.optional(v.string(), 'USA')),
      price_greater_than: v.optional(v.string()),
      dp: v.optional(v.optional(v.string(), '5')),
    }),
  )
  .output(MarketMoversResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
