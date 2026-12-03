import { os } from '@orpc/server'
import {
  DescribeEntityRecognizerRequestSchema,
  DescribeEntityRecognizerResponseSchema,
} from '../components'

export const postXAmzTargetComprehend20171127DescribeEntityRecognizer = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.DescribeEntityRecognizer',
    description:
      'Provides details about an entity recognizer including status, S3 buckets containing training data, recognizer metadata, metrics, and so on.',
    successDescription: 'Success',
  })
  .input(DescribeEntityRecognizerRequestSchema)
  .output(DescribeEntityRecognizerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
