import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CommitTransactionResponseSchema } from '../components'

const t = initTRPC.create()

export const CommitTransactionRouter = t.router({
  postCommitTransaction: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
