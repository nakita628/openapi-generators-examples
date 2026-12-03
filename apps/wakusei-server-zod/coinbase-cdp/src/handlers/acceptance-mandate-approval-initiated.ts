import { os } from '@orpc/server'
import { AcceptanceMandateApprovalInitiatedEventSchema } from '../components'

export const postAcceptanceMandateApprovalInitiated = os
  .route({
    method: 'POST',
    path: '/acceptanceMandateApprovalInitiated',
    tags: ['Mandates'],
    summary: 'Mandate approval initiated',
    description:
      "Triggered when a customer submits a mandate approval. The mandate's `status` is `approval_pending` and it is not yet usable. No action is required while the approval is processing; wait for the `approval_succeeded` or `approval_failed` event.",
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(AcceptanceMandateApprovalInitiatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
