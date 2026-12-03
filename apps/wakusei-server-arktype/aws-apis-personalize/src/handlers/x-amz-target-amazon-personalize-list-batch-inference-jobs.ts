import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'solutionVersionArn?': type(ArnSchema).and(
        type('unknown').describe(
          'The Amazon Resource Name (ARN) of the solution version from which the batch inference jobs were created.',
        ),
      ),
    }),
  )
  .output(ListBatchInferenceJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
