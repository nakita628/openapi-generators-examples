import { os } from '@orpc/server'
import * as z from 'zod'
import { ArnSchema, ListBatchSegmentJobsResponseSchema } from '../components'

export const postXAmzTargetAmazonPersonalizeListBatchSegmentJobs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonPersonalize.ListBatchSegmentJobs',
    description:
      'Gets a list of the batch segment jobs that have been performed off of a solution version that you specify.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      solutionVersionArn: z
        .intersection(
          ArnSchema,
          z
            .any()
            .meta({
              description:
                'The Amazon Resource Name (ARN) of the solution version that the batch segment jobs used to generate batch segments.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListBatchSegmentJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
