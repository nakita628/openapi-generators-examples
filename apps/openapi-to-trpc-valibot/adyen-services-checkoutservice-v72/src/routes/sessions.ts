import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CheckoutSessionPatchSessionResponseSchema,
  CreateCheckoutSessionRequestSchema,
  CreateCheckoutSessionResponseSchema,
  SessionAmountUpdateSchema,
  SessionResultResponseSchema,
} from '../components'

const t = initTRPC.create()

export const sessionsRouter = t.router({
  postSessions: t.procedure
    .input(CreateCheckoutSessionRequestSchema)
    .output(CreateCheckoutSessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSessionsSessionId: t.procedure
    .input(v.object({ sessionId: v.string(), sessionResult: v.string() }))
    .output(SessionResultResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSessionsSessionId: t.procedure
    .input(
      v.object({
        sessionId: v.string(),
        amount: v.pipe(
          SessionAmountUpdateSchema,
          v.description('The amount to update for the payment session.'),
        ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
