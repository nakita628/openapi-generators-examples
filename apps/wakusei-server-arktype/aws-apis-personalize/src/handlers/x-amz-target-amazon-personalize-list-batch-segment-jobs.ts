import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'solutionVersionArn?': type(ArnSchema).and(
        type('unknown').describe(
          'The Amazon Resource Name (ARN) of the solution version that the batch segment jobs used to generate batch segments.',
        ),
      ),
    }),
  )
  .output(ListBatchSegmentJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
