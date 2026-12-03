import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetEarliestTimestamp200ResponseSchema, IntervalEnumSchema } from '../components'

export const getEarliestTimestamp = os
  .route({
    method: 'GET',
    path: '/earliest_timestamp',
    tags: ['reference_data'],
    summary: 'Earliest timestamp',
    description:
      'The earliest_timestamp endpoint provides the earliest available date and time for a specified financial instrument at a given data interval. This endpoint is useful for determining the starting point of historical data availability for various assets, such as stocks or currencies, allowing users to understand the time range covered by the data.',
  })
  .input(
    v.object({
      symbol: v.optional(v.string()),
      figi: v.optional(v.string()),
      isin: v.optional(v.string()),
      cusip: v.optional(v.string()),
      interval: IntervalEnumSchema,
      exchange: v.optional(v.string()),
      mic_code: v.optional(v.string()),
      timezone: v.optional(v.optional(v.string(), 'Exchange')),
    }),
  )
  .output(GetEarliestTimestamp200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
