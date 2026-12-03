import { os } from '@orpc/server'
import { AcceptanceMandateRevocationInitiatedEventSchema } from '../components'

export const postAcceptanceMandateRevocationInitiated = os
  .route({
    method: 'POST',
    path: '/acceptanceMandateRevocationInitiated',
    tags: ['Mandates'],
    summary: 'Mandate revocation initiated',
    description:
      'Triggered when a wallet revocation is submitted. `mandate.status` becomes `revocation_pending`. This happens regardless of whether the mandate was previously canceled. New authorizations are blocked while in `revocation_pending`. Wait for `revocation_succeeded` or `revocation_failed` before acting.',
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(AcceptanceMandateRevocationInitiatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
