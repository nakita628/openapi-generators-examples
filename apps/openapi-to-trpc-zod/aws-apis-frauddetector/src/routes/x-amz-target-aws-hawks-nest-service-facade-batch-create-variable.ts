import { initTRPC, TRPCError } from '@trpc/server'
import { BatchCreateVariableRequestSchema, BatchCreateVariableResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeBatchCreateVariableRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeBatchCreateVariable: t.procedure
    .input(BatchCreateVariableRequestSchema)
    .output(BatchCreateVariableResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
