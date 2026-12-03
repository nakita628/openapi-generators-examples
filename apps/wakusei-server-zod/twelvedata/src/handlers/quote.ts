import { os } from '@orpc/server'
import * as z from 'zod'
import {
  FormatEnumSchema,
  GetQuote200ResponseSchema,
  IntervalEnumSchema,
  TypeEnumSchema,
} from '../components'

export const getQuote = os
  .route({
    method: 'GET',
    path: '/quote',
    tags: ['market_data'],
    summary: 'Quote',
    description:
      'The quote endpoint provides real-time data for a selected financial instrument, returning essential information such as the latest price, open, high, low, close, volume, and price change. This endpoint is ideal for users needing up-to-date market data to track price movements and trading activity for specific stocks, ETFs, or other securities.',
  })
  .input(
    z.object({
      symbol: z.string().exactOptional(),
      figi: z.string().exactOptional(),
      isin: z.string().exactOptional(),
      cusip: z.string().exactOptional(),
      interval: IntervalEnumSchema.exactOptional(),
      exchange: z.string().exactOptional(),
      mic_code: z.string().exactOptional(),
      country: z.string().exactOptional(),
      volume_time_period: z.coerce.bigint().pipe(z.int64()).default(9n).exactOptional(),
      type: TypeEnumSchema.exactOptional(),
      format: FormatEnumSchema.exactOptional(),
      delimiter: z.string().default(';').exactOptional(),
      prepost: z.stringbool().default(false).exactOptional(),
      eod: z.stringbool().default(false).exactOptional(),
      rolling_period: z.coerce.bigint().pipe(z.int64()).default(24n).exactOptional(),
      dp: z.coerce.bigint().pipe(z.int64()).default(5n).exactOptional(),
      timezone: z.string().default('Exchange').exactOptional(),
    }),
  )
  .output(GetQuote200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
