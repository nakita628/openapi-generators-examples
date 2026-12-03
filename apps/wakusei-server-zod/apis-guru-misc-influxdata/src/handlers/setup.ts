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
    summary: 'Check if database has default user, org, bucket',
    description: 'Returns `true` if no default user, organization, or bucket has been created.',
    successDescription: 'allowed true or false',
  })
  .output(IsOnboardingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSetup = os
  .route({
    method: 'POST',
    path: '/setup',
    tags: ['Setup'],
    summary: 'Set up initial user, org and bucket',
    description: 'Post an onboarding request to set up initial user, org and bucket.',
    successStatus: 201,
    successDescription: 'Created default user, bucket, org',
  })
  .input(OnboardingRequestSchema)
  .output(OnboardingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
