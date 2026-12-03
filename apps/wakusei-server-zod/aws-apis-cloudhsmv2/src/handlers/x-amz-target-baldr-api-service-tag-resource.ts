import { os } from '@orpc/server'
import { TagResourceRequestSchema, TagResourceResponseSchema } from '../components'

export const postXAmzTargetBaldrApiServiceTagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=BaldrApiService.TagResource',
    description: 'Adds or overwrites one or more tags for the specified AWS CloudHSM cluster.',
    successDescription: 'Success',
  })
  .input(TagResourceRequestSchema)
  .output(TagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
