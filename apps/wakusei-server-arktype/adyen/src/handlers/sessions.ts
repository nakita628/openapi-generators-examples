import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreateCheckoutSessionRequestSchema,
  CreateCheckoutSessionResponseSchema,
  SessionResultResponseSchema,
} from '../components'

export const postSessions = os
  .route({
    method: 'POST',
    path: '/sessions',
    tags: ['Payments'],
    summary: 'Create a payment session',
    description:
      'Creates a payment session for [Drop-in](https://docs.adyen.com/online-payments/build-your-integration/sessions-flow/?platform=Web&integration=Drop-in), [Components](https://docs.adyen.com/online-payments/build-your-integration/sessions-flow/?platform=Web&integration=Components), and [Hosted Checkout](https://docs.adyen.com/online-payments/build-your-integration/sessions-flow/?platform=Web&integration=Hosted+Checkout) integrations.\n\nThe response contains encrypted payment session data. The front end then uses the session data to make any required server-side calls for the payment flow.\n\nYou get the payment outcome asynchronously, in an [AUTHORISATION](https://docs.adyen.com/api-explorer/#/Webhooks/latest/post/AUTHORISATION) webhook.',
    successStatus: 201,
    successDescription:
      'Created - the request has been fulfilled and has resulted in one or more new resources being created.',
  })
  .input(CreateCheckoutSessionRequestSchema)
  .output(CreateCheckoutSessionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSessionsSessionId = os
  .route({
    method: 'GET',
    path: '/sessions/{sessionId}',
    tags: ['Payments'],
    summary: 'Get the result of a payment session',
    description:
      'Returns the status of the payment session with the `sessionId` and `sessionResult` specified in the path.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(type({ sessionId: type('string'), sessionResult: type('string') }))
  .output(SessionResultResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
