import { os } from '@orpc/server'
import { DeleteUserProfileRequestSchema, DeleteUserProfileResultSchema } from '../components'

export const postXAmzTargetCodeStar20170419DeleteUserProfile = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeStar_20170419.DeleteUserProfile',
    description:
      'Deletes a user profile in AWS CodeStar, including all personal preference data associated with that profile, such as display name and email address. It does not delete the history of that user, for example the history of commits made by that user.',
    successDescription: 'Success',
  })
  .input(DeleteUserProfileRequestSchema)
  .output(DeleteUserProfileResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
