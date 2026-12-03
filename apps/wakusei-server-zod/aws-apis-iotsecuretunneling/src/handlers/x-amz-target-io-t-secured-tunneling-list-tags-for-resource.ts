import { os } from '@orpc/server'
import { ListTagsForResourceRequestSchema, ListTagsForResourceResponseSchema } from '../components'

export const postXAmzTargetIoTSecuredTunnelingListTagsForResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=IoTSecuredTunneling.ListTagsForResource',
    description: 'Lists the tags for the specified resource.',
    successDescription: 'Success',
  })
  .input(ListTagsForResourceRequestSchema)
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
