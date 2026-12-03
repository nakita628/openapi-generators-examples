import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      market: MarketEnumSchema,
      'direction?': DirectionEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 50n || ctx.mustBe('at most 50')),
      'country?': type('string'),
      'price_greater_than?': type('string'),
      'dp?': type('string'),
    }),
  )
  .output(MarketMoversResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
