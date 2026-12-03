import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BatchExecuteStatementInputSchema, BatchExecuteStatementOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRedshiftDataBatchExecuteStatementRouter = t.router({
  postXAmzTargetRedshiftDataBatchExecuteStatement: t.procedure
    .input(Schema.toStandardSchemaV1(BatchExecuteStatementInputSchema))
    .output(Schema.toStandardSchemaV1(BatchExecuteStatementOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
