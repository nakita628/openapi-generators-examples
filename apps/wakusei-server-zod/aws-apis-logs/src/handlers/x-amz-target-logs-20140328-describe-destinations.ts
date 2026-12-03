import { os } from '@orpc/server'
import * as z from 'zod'
import { DescribeDestinationsResponseSchema, DestinationNameSchema } from '../components'

export const postXAmzTargetLogs20140328DescribeDestinations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Logs_20140328.DescribeDestinations',
    description: 'Lists all your destinations. The results are ASCII-sorted by destination name.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      limit: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      DestinationNamePrefix: z
        .intersection(
          DestinationNameSchema,
          z
            .any()
            .meta({
              description:
                "The prefix to match. If you don't specify a value, no prefix filter is applied.",
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeDestinationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
