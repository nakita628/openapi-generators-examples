import { os } from '@orpc/server'
import {
  CreateBatchInferenceJobRequestSchema,
  CreateBatchInferenceJobResponseSchema,
} from '../components'

export const postXAmzTargetAmazonPersonalizeCreateBatchInferenceJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonPersonalize.CreateBatchInferenceJob',
    description:
      'Creates a batch inference job. The operation can handle up to 50 million records and the input file must be in JSON format. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/creating-batch-inference-job.html">Creating a batch inference job</a>. ',
    successDescription: 'Success',
  })
  .input(CreateBatchInferenceJobRequestSchema)
  .output(CreateBatchInferenceJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
