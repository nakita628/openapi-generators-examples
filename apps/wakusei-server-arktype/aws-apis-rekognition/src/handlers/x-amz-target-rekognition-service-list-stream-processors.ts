import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListStreamProcessorsResponseSchema } from '../components'

export const postXAmzTargetRekognitionServiceListStreamProcessors = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=RekognitionService.ListStreamProcessors',
    description:
      'Gets a list of stream processors that you have created with <a>CreateStreamProcessor</a>. ',
    successDescription: 'Success',
  })
  .input(type({ 'MaxResults?': type('string'), 'NextToken?': type('string') }))
  .output(ListStreamProcessorsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
