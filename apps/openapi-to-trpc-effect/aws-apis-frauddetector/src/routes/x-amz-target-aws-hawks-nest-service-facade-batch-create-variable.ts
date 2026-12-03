import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BatchCreateVariableRequestSchema, BatchCreateVariableResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeBatchCreateVariableRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeBatchCreateVariable: t.procedure
    .input(Schema.toStandardSchemaV1(BatchCreateVariableRequestSchema))
    .output(Schema.toStandardSchemaV1(BatchCreateVariableResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
