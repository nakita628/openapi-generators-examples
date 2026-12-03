import { initTRPC, TRPCError } from '@trpc/server'
import { BatchExecuteStatementInputSchema, BatchExecuteStatementOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRedshiftDataBatchExecuteStatementRouter = t.router({
  postXAmzTargetRedshiftDataBatchExecuteStatement: t.procedure
    .input(BatchExecuteStatementInputSchema)
    .output(BatchExecuteStatementOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
