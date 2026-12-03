import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BeginTransactionResponseSchema } from '../components'

const t = initTRPC.create()

export const BeginTransactionRouter = t.router({
  postBeginTransaction: t.procedure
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
        database: z
          .string()
          .min(0)
          .max(64)
          .meta({ description: 'The name of the database.' })
          .exactOptional(),
        schema: z
          .string()
          .min(0)
          .max(64)
          .meta({ description: 'The name of the database schema.' })
          .exactOptional(),
      }),
    )
    .output(BeginTransactionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
