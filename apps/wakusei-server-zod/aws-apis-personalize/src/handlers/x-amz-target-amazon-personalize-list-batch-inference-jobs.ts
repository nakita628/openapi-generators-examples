import { os } from '@orpc/server'
import * as z from 'zod'
import { ArnSchema, ListBatchInferenceJobsResponseSchema } from '../components'

export const postXAmzTargetAmazonPersonalizeListBatchInferenceJobs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonPersonalize.ListBatchInferenceJobs',
    description:
      'Gets a list of the batch inference jobs that have been performed off of a solution version.',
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
                'The Amazon Resource Name (ARN) of the solution version from which the batch inference jobs were created.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListBatchInferenceJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
