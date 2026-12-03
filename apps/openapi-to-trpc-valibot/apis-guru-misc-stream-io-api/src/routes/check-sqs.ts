import { initTRPC, TRPCError } from '@trpc/server'
import { CheckSQSRequestSchema, CheckSQSResponseSchema } from '../components'

const t = initTRPC.create()

export const checkSqsRouter = t.router({
  postCheckSqs: t.procedure
    .input(CheckSQSRequestSchema)
    .output(CheckSQSResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
