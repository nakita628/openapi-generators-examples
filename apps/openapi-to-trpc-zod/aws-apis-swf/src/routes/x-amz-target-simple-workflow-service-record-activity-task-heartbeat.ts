import { initTRPC, TRPCError } from '@trpc/server'
import { ActivityTaskStatusSchema, RecordActivityTaskHeartbeatInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceRecordActivityTaskHeartbeatRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceRecordActivityTaskHeartbeat: t.procedure
    .input(RecordActivityTaskHeartbeatInputSchema)
    .output(ActivityTaskStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
