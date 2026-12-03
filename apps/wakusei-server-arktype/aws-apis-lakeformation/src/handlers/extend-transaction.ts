import { os } from '@orpc/server'
import { type } from 'arktype'
import { ExtendTransactionResponseSchema } from '../components'

export const postExtendTransaction = os
  .route({
    method: 'POST',
    path: '/ExtendTransaction',
    description:
      '<p>Indicates to the service that the specified transaction is still active and should not be treated as idle and aborted.</p> <p>Write transactions that remain idle for a long period are automatically aborted unless explicitly extended.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'TransactionId?': type('string')
        .and(/[\p{L}\p{N}\p{P}]*/u)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The transaction to extend.'),
    }),
  )
  .output(ExtendTransactionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
