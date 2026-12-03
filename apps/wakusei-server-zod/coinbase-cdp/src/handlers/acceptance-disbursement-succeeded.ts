import { os } from '@orpc/server'
import { AcceptanceDisbursementSucceededEventSchema } from '../components'

export const postAcceptanceDisbursementSucceeded = os
  .route({
    method: 'POST',
    path: '/acceptanceDisbursementSucceeded',
    tags: ['Disbursements'],
    summary: 'Disbursement succeeded',
    description:
      'Sends an `acceptance.disbursement.succeeded` event to your configured webhook URL when a disbursement succeeds.',
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(AcceptanceDisbursementSucceededEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
