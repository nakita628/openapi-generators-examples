import { initTRPC, TRPCError } from '@trpc/server'
import { RunStatementRequestSchema, RunStatementResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueRunStatementRouter = t.router({
  postXAmzTargetAWSGlueRunStatement: t.procedure
    .input(RunStatementRequestSchema)
    .output(RunStatementResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
