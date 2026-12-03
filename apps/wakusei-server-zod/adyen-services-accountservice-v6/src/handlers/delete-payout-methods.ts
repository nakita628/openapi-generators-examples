import { os } from '@orpc/server'
import { DeletePayoutMethodRequestSchema, GenericResponseSchema } from '../components'

export const postDeletePayoutMethods = os
  .route({
    method: 'POST',
    path: '/deletePayoutMethods',
    tags: ['Verification'],
    summary: 'Delete payout methods',
    description: 'Deletes payout methods associated with an account holder.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(DeletePayoutMethodRequestSchema)
  .output(GenericResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
