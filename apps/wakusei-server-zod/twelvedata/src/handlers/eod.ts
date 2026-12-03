import { os } from '@orpc/server'
import * as z from 'zod'
import { GetEod200ResponseSchema, TypeEnumSchema } from '../components'

export const getEod = os
  .route({
    method: 'GET',
    path: '/eod',
    tags: ['market_data'],
    summary: 'End of day price',
    description:
      'The End of Day (EOD) Prices endpoint provides the closing price and other relevant metadata for a financial instrument at the end of a trading day. This endpoint is useful for retrieving daily historical data for stocks, ETFs, or other securities, allowing users to track performance over time and compare daily market movements.',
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
      type: TypeEnumSchema.exactOptional(),
      date: z.string().exactOptional(),
      prepost: z.stringbool().default(false).exactOptional(),
      dp: z.coerce.bigint().pipe(z.int64()).default(5n).exactOptional(),
    }),
  )
  .output(GetEod200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
