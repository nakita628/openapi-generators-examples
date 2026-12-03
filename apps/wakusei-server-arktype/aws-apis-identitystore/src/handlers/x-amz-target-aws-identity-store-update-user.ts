import { os } from '@orpc/server'
import { UpdateUserRequestSchema, UpdateUserResponseSchema } from '../components'

export const postXAmzTargetAWSIdentityStoreUpdateUser = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSIdentityStore.UpdateUser',
    description:
      'For the specified user in the specified identity store, updates the user metadata and attributes.',
    successDescription: 'Success',
  })
  .input(UpdateUserRequestSchema)
  .output(UpdateUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
