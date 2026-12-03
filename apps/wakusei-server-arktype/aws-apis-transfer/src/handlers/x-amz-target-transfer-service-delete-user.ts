import { os } from '@orpc/server'
import { DeleteUserRequestSchema } from '../components'

export const postXAmzTargetTransferServiceDeleteUser = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.DeleteUser',
    description:
      "<p>Deletes the user belonging to a file transfer protocol-enabled server you specify.</p> <p>No response returns from this operation.</p> <note> <p>When you delete a user from a server, the user's information is lost.</p> </note>",
    successDescription: 'Success',
  })
  .input(DeleteUserRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
