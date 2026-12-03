import { os } from '@orpc/server'
import { CreateUserProfileRequestSchema, CreateUserProfileResultSchema } from '../components'

export const postXAmzTargetCodeStar20170419CreateUserProfile = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeStar_20170419.CreateUserProfile',
    description:
      "Creates a profile for a user that includes user preferences, such as the display name and email address assocciated with the user, in AWS CodeStar. The user profile is not project-specific. Information in the user profile is displayed wherever the user's information appears to other users in AWS CodeStar.",
    successDescription: 'Success',
  })
  .input(CreateUserProfileRequestSchema)
  .output(CreateUserProfileResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
