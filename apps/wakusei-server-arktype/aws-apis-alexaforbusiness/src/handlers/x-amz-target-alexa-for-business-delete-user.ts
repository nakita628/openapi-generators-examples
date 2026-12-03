import { os } from '@orpc/server'
import { DeleteUserRequestSchema, DeleteUserResponseSchema } from '../components'

export const postXAmzTargetAlexaForBusinessDeleteUser = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.DeleteUser',
    description: 'Deletes a specified user by user ARN and enrollment ARN.',
    successDescription: 'Success',
  })
  .input(DeleteUserRequestSchema)
  .output(DeleteUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
