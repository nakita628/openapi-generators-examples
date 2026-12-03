import { initTRPC, TRPCError } from '@trpc/server'
import { CountOpenWorkflowExecutionsInputSchema, WorkflowExecutionCountSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceCountOpenWorkflowExecutionsRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceCountOpenWorkflowExecutions: t.procedure
    .input(CountOpenWorkflowExecutionsInputSchema)
    .output(WorkflowExecutionCountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
