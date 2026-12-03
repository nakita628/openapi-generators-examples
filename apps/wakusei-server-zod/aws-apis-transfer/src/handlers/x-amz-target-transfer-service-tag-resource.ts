import { os } from '@orpc/server'
import { TagResourceRequestSchema } from '../components'

export const postXAmzTargetTransferServiceTagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.TagResource',
    description:
      '<p>Attaches a key-value pair to a resource, as identified by its Amazon Resource Name (ARN). Resources are users, servers, roles, and other entities.</p> <p>There is no response returned from this call.</p>',
    successDescription: 'Success',
  })
  .input(TagResourceRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
