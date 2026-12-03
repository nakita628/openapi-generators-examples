import { os } from '@orpc/server'
import { DeleteProfileRequestSchema } from '../components'

export const postXAmzTargetTransferServiceDeleteProfile = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.DeleteProfile',
    description: "Deletes the profile that's specified in the <code>ProfileId</code> parameter.",
    successDescription: 'Success',
  })
  .input(DeleteProfileRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
