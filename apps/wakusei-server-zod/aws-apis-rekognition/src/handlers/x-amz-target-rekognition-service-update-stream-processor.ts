import { os } from '@orpc/server'
import {
  UpdateStreamProcessorRequestSchema,
  UpdateStreamProcessorResponseSchema,
} from '../components'

export const postXAmzTargetRekognitionServiceUpdateStreamProcessor = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=RekognitionService.UpdateStreamProcessor',
    description:
      ' Allows you to update a stream processor. You can change some settings and regions of interest and delete certain parameters. ',
    successDescription: 'Success',
  })
  .input(UpdateStreamProcessorRequestSchema)
  .output(UpdateStreamProcessorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
