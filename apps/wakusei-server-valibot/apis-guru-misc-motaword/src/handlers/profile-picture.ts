import { os } from '@orpc/server'
import { OperationStatusSchema, ProfilePictureUploadSchema } from '../components'

export const postProfilePicture = os
  .route({
    method: 'POST',
    path: '/profile-picture',
    tags: ['User'],
    summary: 'Upload profile picture',
    description:
      'Upload a profile picture on your account. This is used where your profile is mentioned throughout the platform. Your picture is not used publicly.',
    successDescription: 'Successful operation',
  })
  .input(ProfilePictureUploadSchema)
  .output(OperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
