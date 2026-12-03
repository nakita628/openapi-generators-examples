import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CheckoutSessionPatchSessionResponseSchema,
  CreateCheckoutSessionRequestSchema,
  CreateCheckoutSessionResponseSchema,
  SessionAmountUpdateSchema,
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
  .input(v.object({ sessionId: v.string(), sessionResult: v.string() }))
  .output(SessionResultResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSessionsSessionId = os
  .route({
    method: 'PATCH',
    path: '/sessions/{sessionId}',
    tags: ['Payments'],
    summary: 'Update a payment session',
    description:
      "Updates an existing payment session with the `sessionId` specified in the path.\n\nYou can update the session's `amount` and `payable` fields. The session can only be updated if it is not yet payable.",
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    v.object({
      sessionId: v.string(),
      amount: SessionAmountUpdateSchema,
      payable: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Indicates if the session is payable. If the payment amount is final, set this to **true** to indicate that the session is payable, so that the shopper can proceed to submit the payment. When you set this to **true**, you can no longer update the session.\n\nIf you set this to **false**, you must make another request to update the session and set this to **true** before the shopper can submit the payment.\n',
          ),
        ),
      ),
      sessionData: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description(
          'The encoded payment session data from the `beforeSubmit` callback from [Drop-in](https://docs.adyen.com/online-payments/build-your-integration/sessions-flow?platform=Web&integration=Drop-in#update-the-session-amount) or [the Component](https://docs.adyen.com/online-payments/build-your-integration/sessions-flow?platform=Web&integration=Components#update-the-session-amount).',
        ),
      ),
    }),
  )
  .output(CheckoutSessionPatchSessionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
