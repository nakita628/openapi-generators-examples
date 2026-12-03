import { os } from '@orpc/server'
import { AcceptanceMandateApprovalSucceededEventSchema } from '../components'

export const postAcceptanceMandateApprovalSucceeded = os
  .route({
    method: 'POST',
    path: '/acceptanceMandateApprovalSucceeded',
    tags: ['Mandates'],
    summary: 'Mandate approval succeeded',
    description:
      "Triggered when a mandate approval succeeds. The mandate's `status` becomes `approval_succeeded`, its `source` is set, and it is now usable.",
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(AcceptanceMandateApprovalSucceededEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
