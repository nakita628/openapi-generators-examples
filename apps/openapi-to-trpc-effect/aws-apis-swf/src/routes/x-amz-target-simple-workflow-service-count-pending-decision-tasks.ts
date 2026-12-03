import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CountPendingDecisionTasksInputSchema, PendingTaskCountSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceCountPendingDecisionTasksRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceCountPendingDecisionTasks: t.procedure
    .input(Schema.toStandardSchemaV1(CountPendingDecisionTasksInputSchema))
    .output(Schema.toStandardSchemaV1(PendingTaskCountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
