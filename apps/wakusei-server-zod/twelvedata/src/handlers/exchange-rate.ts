import { os } from '@orpc/server'
import * as z from 'zod'
import { FormatEnumSchema, GetExchangeRate200ResponseSchema } from '../components'

export const getExchangeRate = os
  .route({
    method: 'GET',
    path: '/exchange_rate',
    tags: ['currencies'],
    summary: 'Exchange rate',
    description:
      'The exchange rate endpoint provides real-time exchange rates for specified currency pairs, including both forex and cryptocurrency. It returns the current exchange rate value between two currencies, allowing users to quickly access up-to-date conversion rates for financial transactions or market analysis.',
  })
  .input(
    z.object({
      symbol: z.string(),
      date: z.string().exactOptional(),
      format: FormatEnumSchema.exactOptional(),
      delimiter: z.string().default(';').exactOptional(),
      dp: z.coerce.bigint().pipe(z.int64()).default(5n).exactOptional(),
      timezone: z.string().exactOptional(),
    }),
  )
  .output(GetExchangeRate200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
