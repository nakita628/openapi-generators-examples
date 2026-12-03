import { initTRPC, TRPCError } from '@trpc/server'
import { ExecuteStatementInputSchema, ExecuteStatementOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRedshiftDataExecuteStatementRouter = t.router({
  postXAmzTargetRedshiftDataExecuteStatement: t.procedure
    .input(ExecuteStatementInputSchema)
    .output(ExecuteStatementOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
