import { os } from '@orpc/server'
import { UpdateUserProfileRequestSchema, UpdateUserProfileResultSchema } from '../components'

export const postXAmzTargetCodeStar20170419UpdateUserProfile = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeStar_20170419.UpdateUserProfile',
    description:
      "Updates a user's profile in AWS CodeStar. The user profile is not project-specific. Information in the user profile is displayed wherever the user's information appears to other users in AWS CodeStar. ",
    successDescription: 'Success',
  })
  .input(UpdateUserProfileRequestSchema)
  .output(UpdateUserProfileResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
