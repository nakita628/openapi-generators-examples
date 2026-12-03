import { os } from '@orpc/server'
import {
  CreateBatchSegmentJobRequestSchema,
  CreateBatchSegmentJobResponseSchema,
} from '../components'

export const postXAmzTargetAmazonPersonalizeCreateBatchSegmentJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonPersonalize.CreateBatchSegmentJob',
    description:
      'Creates a batch segment job. The operation can handle up to 50 million records and the input file must be in JSON format. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/recommendations-batch.html">Getting batch recommendations and user segments</a>.',
    successDescription: 'Success',
  })
  .input(CreateBatchSegmentJobRequestSchema)
  .output(CreateBatchSegmentJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
