import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      symbol: v.optional(v.string()),
      figi: v.optional(v.string()),
      isin: v.optional(v.string()),
      cusip: v.optional(v.string()),
      exchange: v.optional(v.string()),
      mic_code: v.optional(v.string()),
      country: v.optional(v.string()),
      range: v.optional(RangeSplitsEnumSchema),
      start_date: v.optional(v.string()),
      end_date: v.optional(v.string()),
    }),
  )
  .output(GetSplits200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
