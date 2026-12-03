import { os } from '@orpc/server'
import { CloseAccountHolderRequestSchema, CloseAccountHolderResponseSchema } from '../components'

export const postCloseAccountHolder = os
  .route({
    method: 'POST',
    path: '/closeAccountHolder',
    tags: ['Account holders'],
    summary: 'Close an account holder',
    description:
      "Changes the [status of an account holder](https://docs.adyen.com/classic-platforms/account-holders-and-accounts#account-holder-statuses) to **Closed**. This state is final. If an account holder is closed, you can't process transactions, pay out funds, or reopen it. If payments are made to an account of an account holder with a **Closed** [`status`](https://docs.adyen.com/api-explorer/#/Account/latest/post/getAccountHolder__resParam_verification-accountHolder-checks-status), the payments are sent to your liable account.",
    successDescription: 'OK - the request has succeeded.',
  })
  .input(CloseAccountHolderRequestSchema)
  .output(CloseAccountHolderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
