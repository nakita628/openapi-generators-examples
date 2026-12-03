import { os } from '@orpc/server'
import { DeleteAccessRequestSchema } from '../components'

export const postXAmzTargetTransferServiceDeleteAccess = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.DeleteAccess',
    description:
      'Allows you to delete the access specified in the <code>ServerID</code> and <code>ExternalID</code> parameters.',
    successDescription: 'Success',
  })
  .input(DeleteAccessRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
