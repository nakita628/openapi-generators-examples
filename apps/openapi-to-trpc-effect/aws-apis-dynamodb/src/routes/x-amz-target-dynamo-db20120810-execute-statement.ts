import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ExecuteStatementInputSchema, ExecuteStatementOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810ExecuteStatementRouter = t.router({
  postXAmzTargetDynamoDB20120810ExecuteStatement: t.procedure
    .input(Schema.toStandardSchemaV1(ExecuteStatementInputSchema))
    .output(Schema.toStandardSchemaV1(ExecuteStatementOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
