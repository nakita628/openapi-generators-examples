import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListStreamProcessorsResponseSchema } from '../components'

export const postXAmzTargetRekognitionServiceListStreamProcessors = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=RekognitionService.ListStreamProcessors',
    description:
      'Gets a list of stream processors that you have created with <a>CreateStreamProcessor</a>. ',
    successDescription: 'Success',
  })
  .input(v.object({ MaxResults: v.optional(v.string()), NextToken: v.optional(v.string()) }))
  .output(ListStreamProcessorsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
