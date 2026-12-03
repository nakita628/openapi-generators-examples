import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ActivityTaskStatusSchema, RecordActivityTaskHeartbeatInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceRecordActivityTaskHeartbeatRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceRecordActivityTaskHeartbeat: t.procedure
    .input(Schema.toStandardSchemaV1(RecordActivityTaskHeartbeatInputSchema))
    .output(Schema.toStandardSchemaV1(ActivityTaskStatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
