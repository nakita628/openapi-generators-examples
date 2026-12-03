import { os } from '@orpc/server'
import { DataHelloSchema, DataOnboardSchema, UserSchema } from '../components'

export const getOnboardHello = os
  .route({
    method: 'GET',
    path: '/onboard/hello',
    tags: ['Onboarding'],
    summary: 'Check Onboarding Status',
    description:
      "This will tell you whether the current account requires onboarding or whether you can continue to send requests as usual. You may skip calling this if you're restoring an existing session.",
  })
  .output(DataHelloSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOnboardComplete = os
  .route({
    method: 'POST',
    path: '/onboard/complete',
    tags: ['Onboarding'],
    summary: 'Complete Onboarding',
    description:
      'This sets a new username, completes onboarding and allows a user to start using Revolt.',
  })
  .input(DataOnboardSchema)
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
