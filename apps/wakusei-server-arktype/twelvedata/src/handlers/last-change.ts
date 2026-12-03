import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      endpoint: EndpointEnumSchema,
      'start_date?': type('string'),
      'symbol?': type('string'),
      'exchange?': type('string'),
      'mic_code?': type('string'),
      'country?': type('string'),
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(GetLastChanges200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
