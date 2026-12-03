import { os } from '@orpc/server'
import {
  StartStreamProcessorRequestSchema,
  StartStreamProcessorResponseSchema,
} from '../components'

export const postXAmzTargetRekognitionServiceStartStreamProcessor = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=RekognitionService.StartStreamProcessor',
    description:
      '<p>Starts processing a stream processor. You create a stream processor by calling <a>CreateStreamProcessor</a>. To tell <code>StartStreamProcessor</code> which stream processor to start, use the value of the <code>Name</code> field specified in the call to <code>CreateStreamProcessor</code>.</p> <p>If you are using a label detection stream processor to detect labels, you need to provide a <code>Start selector</code> and a <code>Stop selector</code> to determine the length of the stream processing time.</p>',
    successDescription: 'Success',
  })
  .input(StartStreamProcessorRequestSchema)
  .output(StartStreamProcessorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
