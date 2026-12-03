import { os } from '@orpc/server'
import { CreateUserRequestSchema, CreateUserResponseSchema } from '../components'

export const postXAmzTargetAWSIdentityStoreCreateUser = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSIdentityStore.CreateUser',
    description: 'Creates a user within the specified identity store.',
    successDescription: 'Success',
  })
  .input(CreateUserRequestSchema)
  .output(CreateUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
