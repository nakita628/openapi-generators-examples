import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      market: MarketEnumSchema,
      direction: DirectionEnumSchema.exactOptional(),
      outputsize: z.coerce.bigint().pipe(z.int64().min(1n).max(50n)).default(30n).exactOptional(),
      country: z.string().default('USA').exactOptional(),
      price_greater_than: z.string().exactOptional(),
      dp: z.string().default('5').exactOptional(),
    }),
  )
  .output(MarketMoversResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
