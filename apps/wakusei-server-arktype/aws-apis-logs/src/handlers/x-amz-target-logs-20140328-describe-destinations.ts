import { os } from '@orpc/server'
import { type } from 'arktype'
import { DescribeDestinationsResponseSchema, DestinationNameSchema } from '../components'

export const postXAmzTargetLogs20140328DescribeDestinations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Logs_20140328.DescribeDestinations',
    description: 'Lists all your destinations. The results are ASCII-sorted by destination name.',
    successDescription: 'Success',
  })
  .input(
    type({
      'limit?': type('string'),
      'nextToken?': type('string'),
      'DestinationNamePrefix?': type(DestinationNameSchema).and(
        type('unknown').describe(
          "The prefix to match. If you don't specify a value, no prefix filter is applied.",
        ),
      ),
    }),
  )
  .output(DescribeDestinationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
