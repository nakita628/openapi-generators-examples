import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      solutionVersionArn: v.optional(
        v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the solution version from which the batch inference jobs were created.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListBatchInferenceJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
