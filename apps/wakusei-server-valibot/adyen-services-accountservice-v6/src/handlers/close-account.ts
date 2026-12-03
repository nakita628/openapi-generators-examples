import { os } from '@orpc/server'
import { CloseAccountRequestSchema, CloseAccountResponseSchema } from '../components'

export const postCloseAccount = os
  .route({
    method: 'POST',
    path: '/closeAccount',
    tags: ['Accounts'],
    summary: 'Close an account',
    description:
      'Closes an account. If an account is closed, you cannot process transactions, pay out its funds, or reopen it. If payments are made to a closed account, the payments are sent to your liable account.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(CloseAccountRequestSchema)
  .output(CloseAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
