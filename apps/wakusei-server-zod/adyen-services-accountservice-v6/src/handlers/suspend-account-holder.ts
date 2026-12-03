import { os } from '@orpc/server'
import {
  SuspendAccountHolderRequestSchema,
  SuspendAccountHolderResponseSchema,
} from '../components'

export const postSuspendAccountHolder = os
  .route({
    method: 'POST',
    path: '/suspendAccountHolder',
    tags: ['Account holders'],
    summary: 'Suspend an account holder',
    description:
      'Changes the [status of an account holder](https://docs.adyen.com/classic-platforms/account-holders-and-accounts#account-holder-statuses) to **Suspended**.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(SuspendAccountHolderRequestSchema)
  .output(SuspendAccountHolderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
