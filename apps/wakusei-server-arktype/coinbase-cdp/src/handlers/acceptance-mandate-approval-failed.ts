import { os } from '@orpc/server'
import { AcceptanceMandateApprovalFailedEventSchema } from '../components'

export const postAcceptanceMandateApprovalFailed = os
  .route({
    method: 'POST',
    path: '/acceptanceMandateApprovalFailed',
    tags: ['Mandates'],
    summary: 'Mandate approval failed',
    description:
      "Triggered when a mandate approval fails. The mandate's `status` becomes `approval_failed` and it is not usable. Inspect `data.approval.error` and retry by submitting a new approval.",
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(AcceptanceMandateApprovalFailedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
