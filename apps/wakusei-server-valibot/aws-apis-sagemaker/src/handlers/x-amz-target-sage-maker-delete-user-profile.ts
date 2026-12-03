import { os } from '@orpc/server'
import { DeleteUserProfileRequestSchema } from '../components'

export const postXAmzTargetSageMakerDeleteUserProfile = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DeleteUserProfile',
    description:
      'Deletes a user profile. When a user profile is deleted, the user loses access to their EFS volume, including data, notebooks, and other artifacts.',
    successDescription: 'Success',
  })
  .input(DeleteUserProfileRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
