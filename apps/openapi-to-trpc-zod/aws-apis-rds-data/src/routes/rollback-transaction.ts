import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { RollbackTransactionResponseSchema } from '../components'

const t = initTRPC.create()

export const RollbackTransactionRouter = t.router({
  postRollbackTransaction: t.procedure
    .input(
      z.object({
        resourceArn: z
          .string()
          .min(11)
          .max(100)
          .meta({
            description: 'The Amazon Resource Name (ARN) of the Aurora Serverless DB cluster.',
          }),
        secretArn: z
          .string()
          .min(11)
          .max(100)
          .meta({
            description: 'The name or ARN of the secret that enables access to the DB cluster.',
          }),
        transactionId: z
          .string()
          .min(0)
          .max(192)
          .meta({ description: 'The identifier of the transaction to roll back.' }),
      }),
    )
    .output(RollbackTransactionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
