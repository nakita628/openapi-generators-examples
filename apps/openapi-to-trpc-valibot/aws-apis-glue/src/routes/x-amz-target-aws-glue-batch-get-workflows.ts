import { initTRPC, TRPCError } from '@trpc/server'
import { BatchGetWorkflowsRequestSchema, BatchGetWorkflowsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueBatchGetWorkflowsRouter = t.router({
  postXAmzTargetAWSGlueBatchGetWorkflows: t.procedure
    .input(BatchGetWorkflowsRequestSchema)
    .output(BatchGetWorkflowsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
