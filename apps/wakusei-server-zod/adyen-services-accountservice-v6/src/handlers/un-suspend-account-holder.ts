import { os } from '@orpc/server'
import {
  UnSuspendAccountHolderRequestSchema,
  UnSuspendAccountHolderResponseSchema,
} from '../components'

export const postUnSuspendAccountHolder = os
  .route({
    method: 'POST',
    path: '/unSuspendAccountHolder',
    tags: ['Account holders'],
    summary: 'Unsuspend an account holder',
    description:
      'Changes the [status of an account holder](https://docs.adyen.com/classic-platforms/account-holders-and-accounts#account-holder-statuses) from **Suspended** to **Inactive**. \nAccount holders can have a **Suspended** [`status`](https://docs.adyen.com/api-explorer/#/Account/latest/post/getAccountHolder__resParam_verification-accountHolder-checks-status) if you suspend them through the [`/suspendAccountHolder`](https://docs.adyen.com/api-explorer/#/Account/v5/post/suspendAccountHolder) endpoint or if a verification deadline expires.\n\nYou can only unsuspend account holders if they do not have verification checks with a **FAILED** [`status`](https://docs.adyen.com/api-explorer/#/Account/latest/post/getAccountHolder__resParam_verification-accountHolder-checks-status).',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(UnSuspendAccountHolderRequestSchema)
  .output(UnSuspendAccountHolderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
