import { os } from '@orpc/server'
import {
  RefundNotPaidOutTransfersRequestSchema,
  RefundNotPaidOutTransfersResponseSchema,
} from '../components'

export const postRefundNotPaidOutTransfers = os
  .route({
    method: 'POST',
    path: '/refundNotPaidOutTransfers',
    tags: ['General'],
    summary: 'Refund all transactions of an account since the most recent payout',
    description:
      "Refunds all the transactions of an account that have taken place since the most recent payout. This request is on a account basis (as opposed to a payment basis), so only the portion of the payment that was made to the specified account is refunded. The commissions, fees, and payments to other accounts remain in the accounts to which they were sent as designated by the original payment's split details.",
    successDescription: 'OK - the request has succeeded.',
  })
  .input(RefundNotPaidOutTransfersRequestSchema)
  .output(RefundNotPaidOutTransfersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
