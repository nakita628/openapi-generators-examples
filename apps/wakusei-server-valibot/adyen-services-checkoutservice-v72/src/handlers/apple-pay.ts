import { os } from '@orpc/server'
import { ApplePaySessionRequestSchema, ApplePaySessionResponseSchema } from '../components'

export const postApplePaySessions = os
  .route({
    method: 'POST',
    path: '/applePay/sessions',
    tags: ['Utility'],
    summary: 'Get an Apple Pay session',
    description:
      "You need to use this endpoint if you have an API-only integration with Apple Pay which uses Adyen's Apple Pay certificate.\n\nThe endpoint returns the Apple Pay session data which you need to complete the [Apple Pay session validation](https://docs.adyen.com/payment-methods/apple-pay/api-only?tab=adyen-certificate-validation_1#complete-apple-pay-session-validation).",
    successDescription: 'OK - the request has succeeded.',
  })
  .input(ApplePaySessionRequestSchema)
  .output(ApplePaySessionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
