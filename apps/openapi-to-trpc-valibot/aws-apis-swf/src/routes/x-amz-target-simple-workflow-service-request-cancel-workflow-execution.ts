import { initTRPC, TRPCError } from '@trpc/server'
import { RequestCancelWorkflowExecutionInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceRequestCancelWorkflowExecutionRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceRequestCancelWorkflowExecution: t.procedure
    .input(RequestCancelWorkflowExecutionInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
