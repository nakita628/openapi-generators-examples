import { os } from '@orpc/server'
import { RefundFundsTransferRequestSchema, RefundFundsTransferResponseSchema } from '../components'

export const postRefundFundsTransfer = os
  .route({
    method: 'POST',
    path: '/refundFundsTransfer',
    tags: ['General'],
    summary: 'Refund a funds transfer',
    description:
      'Refunds funds transferred from one account to another. Both accounts must be in the same platform, but can have different account holders. ',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(RefundFundsTransferRequestSchema)
  .output(RefundFundsTransferResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
