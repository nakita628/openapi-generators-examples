import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        TransactionId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[\p{L}\p{N}\p{P}]*/u),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
          v.description('The transaction to extend.'),
        ),
      }),
    ),
  )
  .output(ExtendTransactionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
