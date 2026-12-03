import { initTRPC, TRPCError } from '@trpc/server'
import { BatchGetVariableRequestSchema, BatchGetVariableResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeBatchGetVariableRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeBatchGetVariable: t.procedure
    .input(BatchGetVariableRequestSchema)
    .output(BatchGetVariableResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
