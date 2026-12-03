import { os } from '@orpc/server'
import * as z from 'zod'
import { CancelTransactionResponseSchema } from '../components'

export const postCancelTransaction = os
  .route({
    method: 'POST',
    path: '/CancelTransaction',
    description:
      'Attempts to cancel the specified transaction. Returns an exception if the transaction was previously committed.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TransactionId: z
        .string()
        .regex(/[\p{L}\p{N}\p{P}]*/u)
        .min(1)
        .max(255)
        .meta({ description: 'The transaction to cancel.' }),
    }),
  )
  .output(CancelTransactionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
