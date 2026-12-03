import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      symbol: z.string().exactOptional(),
      figi: z.string().exactOptional(),
      isin: z.string().exactOptional(),
      cusip: z.string().exactOptional(),
      exchange: z.string().exactOptional(),
      mic_code: z.string().exactOptional(),
      country: z.string().exactOptional(),
      start_date: z.string().exactOptional(),
      end_date: z.string().exactOptional(),
      page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
      outputsize: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
    }),
  )
  .output(GetMarketCap200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
