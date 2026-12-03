import { os } from '@orpc/server'
import { AcceptanceDisbursementFailedEventSchema } from '../components'

export const postAcceptanceDisbursementFailed = os
  .route({
    method: 'POST',
    path: '/acceptanceDisbursementFailed',
    tags: ['Disbursements'],
    summary: 'Disbursement failed',
    description:
      'Sends an `acceptance.disbursement.failed` event to your configured webhook URL when a disbursement fails.',
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(AcceptanceDisbursementFailedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
