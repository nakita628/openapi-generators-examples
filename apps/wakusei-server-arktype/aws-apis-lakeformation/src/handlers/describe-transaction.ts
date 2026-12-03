import { os } from '@orpc/server'
import { type } from 'arktype'
import { DescribeTransactionResponseSchema } from '../components'

export const postDescribeTransaction = os
  .route({
    method: 'POST',
    path: '/DescribeTransaction',
    description: 'Returns the details of a single transaction.',
    successDescription: 'Success',
  })
  .input(
    type({
      TransactionId: type('string')
        .and(/[\p{L}\p{N}\p{P}]*/u)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The transaction for which to return status.'),
    }),
  )
  .output(DescribeTransactionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
