import { os } from '@orpc/server'
import { type } from 'arktype'
import { CommitTransactionResponseSchema } from '../components'

export const postCommitTransaction = os
  .route({
    method: 'POST',
    path: '/CommitTransaction',
    description:
      'Ends a SQL transaction started with the <code>BeginTransaction</code> operation and commits the changes.',
    successDescription: 'Success',
  })
  .input(
    type({
      resourceArn: type('string')
        .narrow((data, ctx) => [...data].length >= 11 || ctx.mustBe('at least 11 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The Amazon Resource Name (ARN) of the Aurora Serverless DB cluster.'),
      secretArn: type('string')
        .narrow((data, ctx) => [...data].length >= 11 || ctx.mustBe('at least 11 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The name or ARN of the secret that enables access to the DB cluster.'),
      transactionId: type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 192 || ctx.mustBe('at most 192 characters'))
        .describe('The identifier of the transaction to end and commit.'),
    }),
  )
  .output(CommitTransactionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
