import { os } from '@orpc/server'
import { UpdateUserProfileRequestSchema, UpdateUserProfileResponseSchema } from '../components'

export const postXAmzTargetSageMakerUpdateUserProfile = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.UpdateUserProfile',
    description: 'Updates a user profile.',
    successDescription: 'Success',
  })
  .input(UpdateUserProfileRequestSchema)
  .output(UpdateUserProfileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
