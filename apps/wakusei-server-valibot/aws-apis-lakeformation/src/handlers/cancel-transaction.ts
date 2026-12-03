import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      TransactionId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/[\p{L}\p{N}\p{P}]*/u),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        v.description('The transaction to cancel.'),
      ),
    }),
  )
  .output(CancelTransactionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
