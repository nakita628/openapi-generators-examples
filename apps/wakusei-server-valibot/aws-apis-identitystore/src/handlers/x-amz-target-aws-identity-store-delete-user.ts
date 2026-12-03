import { os } from '@orpc/server'
import { DeleteUserRequestSchema, DeleteUserResponseSchema } from '../components'

export const postXAmzTargetAWSIdentityStoreDeleteUser = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSIdentityStore.DeleteUser',
    description: 'Deletes a user within an identity store given <code>UserId</code>.',
    successDescription: 'Success',
  })
  .input(DeleteUserRequestSchema)
  .output(DeleteUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
