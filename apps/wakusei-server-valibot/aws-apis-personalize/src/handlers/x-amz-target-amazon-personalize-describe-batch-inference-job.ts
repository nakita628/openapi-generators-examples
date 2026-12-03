import { os } from '@orpc/server'
import {
  DescribeBatchInferenceJobRequestSchema,
  DescribeBatchInferenceJobResponseSchema,
} from '../components'

export const postXAmzTargetAmazonPersonalizeDescribeBatchInferenceJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonPersonalize.DescribeBatchInferenceJob',
    description:
      'Gets the properties of a batch inference job including name, Amazon Resource Name (ARN), status, input and output configurations, and the ARN of the solution version used to generate the recommendations.',
    successDescription: 'Success',
  })
  .input(DescribeBatchInferenceJobRequestSchema)
  .output(DescribeBatchInferenceJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
