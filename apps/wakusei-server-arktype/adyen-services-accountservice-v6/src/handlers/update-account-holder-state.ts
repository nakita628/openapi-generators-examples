import { os } from '@orpc/server'
import {
  GetAccountHolderStatusResponseSchema,
  UpdateAccountHolderStateRequestSchema,
} from '../components'

export const postUpdateAccountHolderState = os
  .route({
    method: 'POST',
    path: '/updateAccountHolderState',
    tags: ['Account holders'],
    summary: 'Update payout or processing state',
    description: 'Disables or enables the processing or payout state of an account holder.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(UpdateAccountHolderStateRequestSchema)
  .output(GetAccountHolderStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
