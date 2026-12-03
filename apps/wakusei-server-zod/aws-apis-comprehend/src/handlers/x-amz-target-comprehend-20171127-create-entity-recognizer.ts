import { os } from '@orpc/server'
import {
  CreateEntityRecognizerRequestSchema,
  CreateEntityRecognizerResponseSchema,
} from '../components'

export const postXAmzTargetComprehend20171127CreateEntityRecognizer = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.CreateEntityRecognizer',
    description:
      'Creates an entity recognizer using submitted files. After your <code>CreateEntityRecognizer</code> request is submitted, you can check job status using the <code>DescribeEntityRecognizer</code> API. ',
    successDescription: 'Success',
  })
  .input(CreateEntityRecognizerRequestSchema)
  .output(CreateEntityRecognizerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
