import { os } from '@orpc/server'
import { RedactTransactionSchema } from '../components'

export const postTransaction = os
  .route({
    method: 'POST',
    path: '/transaction',
    summary: 'Redact a specific message',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(RedactTransactionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
