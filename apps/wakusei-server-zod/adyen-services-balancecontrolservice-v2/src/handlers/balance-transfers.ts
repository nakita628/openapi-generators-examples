import { os } from '@orpc/server'
import { BalanceTransferRequestSchema, BalanceTransferResponseSchema } from '../components'

export const postBalanceTransfers = os
  .route({
    method: 'POST',
    path: '/balanceTransfers',
    tags: ['Balance transfers'],
    summary: 'Performs a balance transfer',
    description:
      'Performs a balance transfer between merchant accounts. The following conditions must be met before you can successfully transfer balances:\n* The source and destination merchant accounts must be under the same company account and legal entity.\n* The source merchant account must have sufficient funds.\n* The source and destination merchant accounts must have at least one common processing currency.\\n\\n\nWhen sending multiple API requests with the same source and destination merchant accounts, send the requests sequentially and *not* in parallel. Some requests may not be processed if the requests are sent in parallel.\n',
    successDescription: 'OK - The request has succeeded.',
  })
  .input(BalanceTransferRequestSchema)
  .output(BalanceTransferResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
