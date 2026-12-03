import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeWorkflowExecutionInputSchema, WorkflowExecutionDetailSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceDescribeWorkflowExecutionRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceDescribeWorkflowExecution: t.procedure
    .input(DescribeWorkflowExecutionInputSchema)
    .output(WorkflowExecutionDetailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
