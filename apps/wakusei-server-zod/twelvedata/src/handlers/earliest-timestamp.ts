import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      symbol: z.string().exactOptional(),
      figi: z.string().exactOptional(),
      isin: z.string().exactOptional(),
      cusip: z.string().exactOptional(),
      interval: IntervalEnumSchema,
      exchange: z.string().exactOptional(),
      mic_code: z.string().exactOptional(),
      timezone: z.string().default('Exchange').exactOptional(),
    }),
  )
  .output(GetEarliestTimestamp200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
