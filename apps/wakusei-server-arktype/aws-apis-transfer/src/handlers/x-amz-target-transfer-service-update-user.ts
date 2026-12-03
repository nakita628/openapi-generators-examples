import { os } from '@orpc/server'
import { UpdateUserRequestSchema, UpdateUserResponseSchema } from '../components'

export const postXAmzTargetTransferServiceUpdateUser = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.UpdateUser',
    description:
      '<p>Assigns new properties to a user. Parameters you pass modify any or all of the following: the home directory, role, and policy for the <code>UserName</code> and <code>ServerId</code> you specify.</p> <p>The response returns the <code>ServerId</code> and the <code>UserName</code> for the updated user.</p>',
    successDescription: 'Success',
  })
  .input(UpdateUserRequestSchema)
  .output(UpdateUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
