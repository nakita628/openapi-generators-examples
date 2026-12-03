import { os } from '@orpc/server'
import { DeleteBankAccountRequestSchema, GenericResponseSchema } from '../components'

export const postDeleteBankAccounts = os
  .route({
    method: 'POST',
    path: '/deleteBankAccounts',
    tags: ['Verification'],
    summary: 'Delete bank accounts',
    description: 'Deletes bank accounts associated with an account holder. ',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(DeleteBankAccountRequestSchema)
  .output(GenericResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
