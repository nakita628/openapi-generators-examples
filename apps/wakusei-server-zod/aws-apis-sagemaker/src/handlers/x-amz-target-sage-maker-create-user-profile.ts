import { os } from '@orpc/server'
import { CreateUserProfileRequestSchema, CreateUserProfileResponseSchema } from '../components'

export const postXAmzTargetSageMakerCreateUserProfile = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.CreateUserProfile',
    description:
      'Creates a user profile. A user profile represents a single user within a domain, and is the main way to reference a "person" for the purposes of sharing, reporting, and other user-oriented features. This entity is created when a user onboards to Amazon SageMaker Studio. If an administrator invites a person by email or imports them from IAM Identity Center, a user profile is automatically created. A user profile is the primary holder of settings for an individual user and has a reference to the user\'s private Amazon Elastic File System (EFS) home directory. ',
    successDescription: 'Success',
  })
  .input(CreateUserProfileRequestSchema)
  .output(CreateUserProfileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
