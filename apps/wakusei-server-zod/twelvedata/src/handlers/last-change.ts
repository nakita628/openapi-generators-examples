import { os } from '@orpc/server'
import * as z from 'zod'
import { EndpointEnumSchema, GetLastChanges200ResponseSchema } from '../components'

export const getLastChangeEndpoint = os
  .route({
    method: 'GET',
    path: '/last_change/{endpoint}',
    tags: ['fundamentals'],
    summary: 'Last changes',
    description:
      'The last change endpoint provides the most recent updates to fundamental data for a specified dataset. It returns a timestamp indicating when the data was last modified, allowing users to efficiently manage API requests by only fetching new data when changes occur. This helps optimize data retrieval and reduce unnecessary API credit usage.',
  })
  .input(
    z.object({
      endpoint: EndpointEnumSchema,
      start_date: z.string().exactOptional(),
      symbol: z.string().exactOptional(),
      exchange: z.string().exactOptional(),
      mic_code: z.string().exactOptional(),
      country: z.string().exactOptional(),
      page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
      outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    }),
  )
  .output(GetLastChanges200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
