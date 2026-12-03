import { initTRPC, TRPCError } from '@trpc/server'
import { GetStatementRequestSchema, GetStatementResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetStatementRouter = t.router({
  postXAmzTargetAWSGlueGetStatement: t.procedure
    .input(GetStatementRequestSchema)
    .output(GetStatementResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
