import { os } from '@orpc/server'
import { GetOnboardingUrlRequestSchema, GetOnboardingUrlResponseSchema } from '../components'

export const postGetOnboardingUrl = os
  .route({
    method: 'POST',
    path: '/getOnboardingUrl',
    tags: ['Hosted Onboarding Page'],
    summary: 'Get a link to a Adyen-hosted onboarding page',
    description:
      'Returns a link to an Adyen-hosted onboarding page (HOP) that you can send to your account holder. For more information on how to use HOP, refer to [Hosted onboarding](https://docs.adyen.com/classic-platforms/onboard-users/hosted-onboarding-page).',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(GetOnboardingUrlRequestSchema)
  .output(GetOnboardingUrlResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
