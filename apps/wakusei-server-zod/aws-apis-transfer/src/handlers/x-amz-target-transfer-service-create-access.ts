import { os } from '@orpc/server'
import { CreateAccessRequestSchema, CreateAccessResponseSchema } from '../components'

export const postXAmzTargetTransferServiceCreateAccess = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.CreateAccess',
    description:
      'Used by administrators to choose which groups in the directory should have access to upload and download files over the enabled protocols using Transfer Family. For example, a Microsoft Active Directory might contain 50,000 users, but only a small fraction might need the ability to transfer files to the server. An administrator can use <code>CreateAccess</code> to limit the access to the correct set of users who need this ability.',
    successDescription: 'Success',
  })
  .input(CreateAccessRequestSchema)
  .output(CreateAccessResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
