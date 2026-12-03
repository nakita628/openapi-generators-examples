import { os } from '@orpc/server'
import { DeleteUserRequestSchema, DeleteUserResponseSchema } from '../components'

export const postXAmzTargetWorkMailServiceDeleteUser = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.DeleteUser',
    description:
      '<p>Deletes a user from WorkMail and all subsequent systems. Before you can delete a user, the user state must be <code>DISABLED</code>. Use the <a>DescribeUser</a> action to confirm the user state.</p> <p>Deleting a user is permanent and cannot be undone. WorkMail archives user mailboxes for 30 days before they are permanently removed.</p>',
    successDescription: 'Success',
  })
  .input(DeleteUserRequestSchema)
  .output(DeleteUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
