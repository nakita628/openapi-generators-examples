import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      resourceArn: v.pipe(
        v.pipe(v.string(), v.minCodePoints(11), v.maxCodePoints(100)),
        v.description('The Amazon Resource Name (ARN) of the Aurora Serverless DB cluster.'),
      ),
      secretArn: v.pipe(
        v.pipe(v.string(), v.minCodePoints(11), v.maxCodePoints(100)),
        v.description('The name or ARN of the secret that enables access to the DB cluster.'),
      ),
      transactionId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(192)),
        v.description('The identifier of the transaction to end and commit.'),
      ),
    }),
  )
  .output(CommitTransactionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
