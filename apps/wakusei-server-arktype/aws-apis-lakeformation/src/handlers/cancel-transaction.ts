import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      TransactionId: type('string')
        .and(/[\p{L}\p{N}\p{P}]*/u)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The transaction to cancel.'),
    }),
  )
  .output(CancelTransactionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
