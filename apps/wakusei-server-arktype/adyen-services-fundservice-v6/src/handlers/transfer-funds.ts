import { os } from '@orpc/server'
import { TransferFundsRequestSchema, TransferFundsResponseSchema } from '../components'

export const postTransferFunds = os
  .route({
    method: 'POST',
    path: '/transferFunds',
    tags: ['General'],
    summary: 'Transfer funds between platform accounts',
    description:
      'Transfers funds from one account to another account. Both accounts must be in the same platform, but can have different account holders. The transfer must include a transfer code, which should be determined by the platform, in compliance with local regulations.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(TransferFundsRequestSchema)
  .output(TransferFundsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
