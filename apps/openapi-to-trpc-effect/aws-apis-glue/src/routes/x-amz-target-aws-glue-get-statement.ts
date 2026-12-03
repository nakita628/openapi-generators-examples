import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetStatementRequestSchema, GetStatementResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetStatementRouter = t.router({
  postXAmzTargetAWSGlueGetStatement: t.procedure
    .input(Schema.toStandardSchemaV1(GetStatementRequestSchema))
    .output(Schema.toStandardSchemaV1(GetStatementResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
