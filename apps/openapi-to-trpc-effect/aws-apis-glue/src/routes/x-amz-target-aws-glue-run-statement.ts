import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RunStatementRequestSchema, RunStatementResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueRunStatementRouter = t.router({
  postXAmzTargetAWSGlueRunStatement: t.procedure
    .input(Schema.toStandardSchemaV1(RunStatementRequestSchema))
    .output(Schema.toStandardSchemaV1(RunStatementResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
