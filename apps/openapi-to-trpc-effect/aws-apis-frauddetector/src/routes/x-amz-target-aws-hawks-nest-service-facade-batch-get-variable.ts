import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BatchGetVariableRequestSchema, BatchGetVariableResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeBatchGetVariableRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeBatchGetVariable: t.procedure
    .input(Schema.toStandardSchemaV1(BatchGetVariableRequestSchema))
    .output(Schema.toStandardSchemaV1(BatchGetVariableResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
