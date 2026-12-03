import { os } from '@orpc/server'
import {
  IsOnboardingSchema,
  OnboardingRequestSchema,
  OnboardingResponseSchema,
} from '../components'

export const getSetup = os
  .route({
    method: 'GET',
    path: '/setup',
    tags: ['Setup'],
    summary: 'Retrieve setup status',
    description:
      'Check if setup is allowed. Returns `true` if no default user, organization, or bucket have been created.',
    successDescription: 'Setup is allowed, true or false',
  })
  .output(IsOnboardingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSetup = os
  .route({
    method: 'POST',
    path: '/setup',
    tags: ['Setup'],
    summary: 'Create an initial user, organization, and bucket',
    description: 'Post an onboarding request to create an initial user, organization, and bucket.',
    successStatus: 201,
    successDescription: 'The created default user, bucket, and organization',
  })
  .input(OnboardingRequestSchema)
  .output(OnboardingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSetupUser = os
  .route({
    method: 'POST',
    path: '/setup/user',
    tags: ['Setup'],
    summary: 'Create a new user, organization, and bucket',
    description: 'Post an onboarding request to create a new user, organization, and bucket.',
    successStatus: 201,
    successDescription: 'The created default user, bucket, and organization.',
  })
  .input(OnboardingRequestSchema)
  .output(OnboardingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
