import { initTRPC, TRPCError } from '@trpc/server'
import {
  CountClosedWorkflowExecutionsInputSchema,
  WorkflowExecutionCountSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceCountClosedWorkflowExecutionsRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceCountClosedWorkflowExecutions: t.procedure
    .input(CountClosedWorkflowExecutionsInputSchema)
    .output(WorkflowExecutionCountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
