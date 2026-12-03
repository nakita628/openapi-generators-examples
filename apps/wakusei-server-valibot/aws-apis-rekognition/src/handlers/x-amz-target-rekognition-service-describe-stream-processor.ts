import { os } from '@orpc/server'
import {
  DescribeStreamProcessorRequestSchema,
  DescribeStreamProcessorResponseSchema,
} from '../components'

export const postXAmzTargetRekognitionServiceDescribeStreamProcessor = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=RekognitionService.DescribeStreamProcessor',
    description:
      'Provides information about a stream processor created by <a>CreateStreamProcessor</a>. You can get information about the input and output streams, the input parameters for the face recognition being performed, and the current status of the stream processor.',
    successDescription: 'Success',
  })
  .input(DescribeStreamProcessorRequestSchema)
  .output(DescribeStreamProcessorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
