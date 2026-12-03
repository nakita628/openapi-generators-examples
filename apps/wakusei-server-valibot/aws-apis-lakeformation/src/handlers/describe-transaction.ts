import { os } from '@orpc/server'
import * as v from 'valibot'
import { DescribeTransactionResponseSchema } from '../components'

export const postDescribeTransaction = os
  .route({
    method: 'POST',
    path: '/DescribeTransaction',
    description: 'Returns the details of a single transaction.',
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
        v.description('The transaction for which to return status.'),
      ),
    }),
  )
  .output(DescribeTransactionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
