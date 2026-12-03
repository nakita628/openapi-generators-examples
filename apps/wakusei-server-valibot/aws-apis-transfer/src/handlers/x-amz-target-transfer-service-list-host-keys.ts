import { os } from '@orpc/server'
import { ListHostKeysRequestSchema, ListHostKeysResponseSchema } from '../components'

export const postXAmzTargetTransferServiceListHostKeys = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.ListHostKeys',
    description:
      "Returns a list of host keys for the server that's specified by the <code>ServerId</code> parameter.",
    successDescription: 'Success',
  })
  .input(ListHostKeysRequestSchema)
  .output(ListHostKeysResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
