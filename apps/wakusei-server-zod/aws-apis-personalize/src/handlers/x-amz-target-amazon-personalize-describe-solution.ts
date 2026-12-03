import { os } from '@orpc/server'
import { DescribeSolutionRequestSchema, DescribeSolutionResponseSchema } from '../components'

export const postXAmzTargetAmazonPersonalizeDescribeSolution = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonPersonalize.DescribeSolution',
    description:
      'Describes a solution. For more information on solutions, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateSolution.html">CreateSolution</a>.',
    successDescription: 'Success',
  })
  .input(DescribeSolutionRequestSchema)
  .output(DescribeSolutionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
