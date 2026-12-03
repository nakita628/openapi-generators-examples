import { os } from '@orpc/server'
import { UntagResourceRequestSchema } from '../components'

export const postXAmzTargetTransferServiceUntagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.UntagResource',
    description:
      '<p>Detaches a key-value pair from a resource, as identified by its Amazon Resource Name (ARN). Resources are users, servers, roles, and other entities.</p> <p>No response is returned from this call.</p>',
    successDescription: 'Success',
  })
  .input(UntagResourceRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
