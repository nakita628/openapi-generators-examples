import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ExecuteStatementInputSchema, ExecuteStatementOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRedshiftDataExecuteStatementRouter = t.router({
  postXAmzTargetRedshiftDataExecuteStatement: t.procedure
    .input(Schema.toStandardSchemaV1(ExecuteStatementInputSchema))
    .output(Schema.toStandardSchemaV1(ExecuteStatementOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
