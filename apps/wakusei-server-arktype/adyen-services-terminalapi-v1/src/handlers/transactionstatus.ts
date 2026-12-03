import { os } from '@orpc/server'
import { TransactionStatusRequestSchema, TransactionStatusResponseSchema } from '../components'

export const postTransactionstatus = os
  .route({
    method: 'POST',
    path: '/transactionstatus',
    summary: 'TransactionStatus Request',
    description:
      'Content of the TransactionStatus Request message.\nIt conveys Information requested for status of the last or current Payment, Loyalty or Reversal transaction.',
    successDescription:
      'Content of the TransactionStatus Response message.\nIt conveys Information related to the status of the last or current Payment, Loyalty or Reversal transaction.',
  })
  .input(TransactionStatusRequestSchema)
  .output(TransactionStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
