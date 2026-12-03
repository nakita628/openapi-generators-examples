import { os } from '@orpc/server'
import * as z from 'zod'
import { GetSplits200ResponseSchema, RangeSplitsEnumSchema } from '../components'

export const getSplits = os
  .route({
    method: 'GET',
    path: '/splits',
    tags: ['fundamentals'],
    summary: 'Splits',
    description:
      'The splits endpoint provides historical data on stock split events for a specified company. It returns details including the date of each split and the corresponding split factor.',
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
      range: RangeSplitsEnumSchema.exactOptional(),
      start_date: z.string().exactOptional(),
      end_date: z.string().exactOptional(),
    }),
  )
  .output(GetSplits200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
