import { initTRPC, TRPCError } from '@trpc/server'
import { BatchExecuteStatementInputSchema, BatchExecuteStatementOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810BatchExecuteStatementRouter = t.router({
  postXAmzTargetDynamoDB20120810BatchExecuteStatement: t.procedure
    .input(BatchExecuteStatementInputSchema)
    .output(BatchExecuteStatementOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
