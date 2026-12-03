import { os } from '@orpc/server'
import { StopStreamProcessorRequestSchema, StopStreamProcessorResponseSchema } from '../components'

export const postXAmzTargetRekognitionServiceStopStreamProcessor = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=RekognitionService.StopStreamProcessor',
    description:
      'Stops a running stream processor that was created by <a>CreateStreamProcessor</a>.',
    successDescription: 'Success',
  })
  .input(StopStreamProcessorRequestSchema)
  .output(StopStreamProcessorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
