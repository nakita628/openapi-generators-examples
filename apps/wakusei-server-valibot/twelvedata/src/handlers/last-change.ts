import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      endpoint: EndpointEnumSchema,
      start_date: v.optional(v.string()),
      symbol: v.optional(v.string()),
      exchange: v.optional(v.string()),
      mic_code: v.optional(v.string()),
      country: v.optional(v.string()),
      page: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '1',
        ),
      ),
      outputsize: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '30',
        ),
      ),
    }),
  )
  .output(GetLastChanges200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
