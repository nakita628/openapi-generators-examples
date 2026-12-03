import { os } from '@orpc/server'
import {
  DeleteStreamProcessorRequestSchema,
  DeleteStreamProcessorResponseSchema,
} from '../components'

export const postXAmzTargetRekognitionServiceDeleteStreamProcessor = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=RekognitionService.DeleteStreamProcessor',
    description:
      'Deletes the stream processor identified by <code>Name</code>. You assign the value for <code>Name</code> when you create the stream processor with <a>CreateStreamProcessor</a>. You might not be able to use the same name for a stream processor for a few seconds after calling <code>DeleteStreamProcessor</code>.',
    successDescription: 'Success',
  })
  .input(DeleteStreamProcessorRequestSchema)
  .output(DeleteStreamProcessorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
