import { os } from '@orpc/server'
import { AcceptanceMandateRevocationFailedEventSchema } from '../components'

export const postAcceptanceMandateRevocationFailed = os
  .route({
    method: 'POST',
    path: '/acceptanceMandateRevocationFailed',
    tags: ['Mandates'],
    summary: 'Mandate revocation failed',
    description:
      'Triggered when a wallet revocation fails. `mandate.status` becomes `revocation_failed`. The spending allowance was not removed, so the mandate remains usable if it was usable before the attempt (`revokedAt` stays unset). Inspect `revocation.error` for the reason, then retry with a new wallet revocation.',
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(AcceptanceMandateRevocationFailedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
