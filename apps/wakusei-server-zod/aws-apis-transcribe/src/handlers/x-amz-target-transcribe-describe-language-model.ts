import { os } from '@orpc/server'
import {
  DescribeLanguageModelRequestSchema,
  DescribeLanguageModelResponseSchema,
} from '../components'

export const postXAmzTargetTranscribeDescribeLanguageModel = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Transcribe.DescribeLanguageModel',
    description:
      "<p>Provides information about the specified custom language model.</p> <p>This operation also shows if the base language model that you used to create your custom language model has been updated. If Amazon Transcribe has updated the base model, you can create a new custom language model using the updated base model.</p> <p>If you tried to create a new custom language model and the request wasn't successful, you can use <code>DescribeLanguageModel</code> to help identify the reason for this failure.</p>",
    successDescription: 'Success',
  })
  .input(DescribeLanguageModelRequestSchema)
  .output(DescribeLanguageModelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
