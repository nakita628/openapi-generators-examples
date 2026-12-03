import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      TransactionId: type('string')
        .and(/[\p{L}\p{N}\p{P}]*/u)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The transaction to commit.'),
    }),
  )
  .output(CommitTransactionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
