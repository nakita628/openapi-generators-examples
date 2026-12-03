import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BeginTransactionResponseSchema } from '../components'

const t = initTRPC.create()

export const BeginTransactionRouter = t.router({
  postBeginTransaction: t.procedure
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
        database: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64)),
            v.description('The name of the database.'),
          ),
        ),
        schema: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64)),
            v.description('The name of the database schema.'),
          ),
        ),
      }),
    )
    .output(BeginTransactionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
