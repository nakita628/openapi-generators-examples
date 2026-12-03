import { os } from '@orpc/server'
import { UpdateAccountRequestSchema, UpdateAccountResponseSchema } from '../components'

export const postUpdateAccount = os
  .route({
    method: 'POST',
    path: '/updateAccount',
    tags: ['Accounts'],
    summary: 'Update an account',
    description: 'Updates the description or payout schedule of an account.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(UpdateAccountRequestSchema)
  .output(UpdateAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
