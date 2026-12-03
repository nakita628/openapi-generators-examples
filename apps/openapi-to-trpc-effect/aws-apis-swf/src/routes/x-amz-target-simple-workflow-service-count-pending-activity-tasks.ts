import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CountPendingActivityTasksInputSchema, PendingTaskCountSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceCountPendingActivityTasksRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceCountPendingActivityTasks: t.procedure
    .input(Schema.toStandardSchemaV1(CountPendingActivityTasksInputSchema))
    .output(Schema.toStandardSchemaV1(PendingTaskCountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
