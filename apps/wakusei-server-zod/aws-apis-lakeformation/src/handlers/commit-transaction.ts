import { os } from '@orpc/server'
import * as z from 'zod'
import { CommitTransactionResponseSchema } from '../components'

export const postCommitTransaction = os
  .route({
    method: 'POST',
    path: '/CommitTransaction',
    description:
      'Attempts to commit the specified transaction. Returns an exception if the transaction was previously aborted. This API action is idempotent if called multiple times for the same transaction.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TransactionId: z
        .string()
        .regex(/[\p{L}\p{N}\p{P}]*/u)
        .min(1)
        .max(255)
        .meta({ description: 'The transaction to commit.' }),
    }),
  )
  .output(CommitTransactionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
