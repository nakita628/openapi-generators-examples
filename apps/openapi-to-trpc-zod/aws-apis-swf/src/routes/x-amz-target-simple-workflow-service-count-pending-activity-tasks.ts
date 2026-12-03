import { initTRPC, TRPCError } from '@trpc/server'
import { CountPendingActivityTasksInputSchema, PendingTaskCountSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceCountPendingActivityTasksRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceCountPendingActivityTasks: t.procedure
    .input(CountPendingActivityTasksInputSchema)
    .output(PendingTaskCountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
