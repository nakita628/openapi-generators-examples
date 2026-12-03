import { initTRPC, TRPCError } from '@trpc/server'
import { CountPendingDecisionTasksInputSchema, PendingTaskCountSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceCountPendingDecisionTasksRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceCountPendingDecisionTasks: t.procedure
    .input(CountPendingDecisionTasksInputSchema)
    .output(PendingTaskCountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
