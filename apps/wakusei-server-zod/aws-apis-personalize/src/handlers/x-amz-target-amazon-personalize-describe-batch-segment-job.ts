import { os } from '@orpc/server'
import {
  DescribeBatchSegmentJobRequestSchema,
  DescribeBatchSegmentJobResponseSchema,
} from '../components'

export const postXAmzTargetAmazonPersonalizeDescribeBatchSegmentJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonPersonalize.DescribeBatchSegmentJob',
    description:
      'Gets the properties of a batch segment job including name, Amazon Resource Name (ARN), status, input and output configurations, and the ARN of the solution version used to generate segments.',
    successDescription: 'Success',
  })
  .input(DescribeBatchSegmentJobRequestSchema)
  .output(DescribeBatchSegmentJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
