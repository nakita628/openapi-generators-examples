import { os } from '@orpc/server'
import { AcceptanceMandateCanceledEventSchema } from '../components'

export const postAcceptanceMandateCanceled = os
  .route({
    method: 'POST',
    path: '/acceptanceMandateCanceled',
    tags: ['Mandates'],
    summary: 'Mandate canceled',
    description:
      "Triggered when the merchant cancels a mandate. The mandate's `status` becomes `canceled` and `canceledAt` is set. The on-chain spending allowance is unaffected; it is removed only when a wallet revocation sets `mandate.revokedAt`.",
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(AcceptanceMandateCanceledEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
