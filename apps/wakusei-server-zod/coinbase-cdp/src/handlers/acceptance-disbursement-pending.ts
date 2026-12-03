import { os } from '@orpc/server'
import { AcceptanceDisbursementPendingEventSchema } from '../components'

export const postAcceptanceDisbursementPending = os
  .route({
    method: 'POST',
    path: '/acceptanceDisbursementPending',
    tags: ['Disbursements'],
    summary: 'Disbursement pending',
    description:
      'Sends an `acceptance.disbursement.pending` event to your configured webhook URL when a disbursement is created with `pending` status.',
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(AcceptanceDisbursementPendingEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
