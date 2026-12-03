import { os } from '@orpc/server'
import * as z from 'zod'
import { ListStreamProcessorsResponseSchema } from '../components'

export const postXAmzTargetRekognitionServiceListStreamProcessors = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=RekognitionService.ListStreamProcessors',
    description:
      'Gets a list of stream processors that you have created with <a>CreateStreamProcessor</a>. ',
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(ListStreamProcessorsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
