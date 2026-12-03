import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CancelStatementRequestSchema, CancelStatementResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueCancelStatementRouter = t.router({
  postXAmzTargetAWSGlueCancelStatement: t.procedure
    .input(Schema.toStandardSchemaV1(CancelStatementRequestSchema))
    .output(Schema.toStandardSchemaV1(CancelStatementResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
