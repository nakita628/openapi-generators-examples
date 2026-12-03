import { os } from '@orpc/server'
import {
  DescribeSolutionVersionRequestSchema,
  DescribeSolutionVersionResponseSchema,
} from '../components'

export const postXAmzTargetAmazonPersonalizeDescribeSolutionVersion = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonPersonalize.DescribeSolutionVersion',
    description:
      'Describes a specific version of a solution. For more information on solutions, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateSolution.html">CreateSolution</a> ',
    successDescription: 'Success',
  })
  .input(DescribeSolutionVersionRequestSchema)
  .output(DescribeSolutionVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
