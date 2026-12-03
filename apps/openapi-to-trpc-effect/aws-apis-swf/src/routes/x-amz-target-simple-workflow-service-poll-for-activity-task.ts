import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ActivityTaskSchema, PollForActivityTaskInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServicePollForActivityTaskRouter = t.router({
  postXAmzTargetSimpleWorkflowServicePollForActivityTask: t.procedure
    .input(Schema.toStandardSchemaV1(PollForActivityTaskInputSchema))
    .output(Schema.toStandardSchemaV1(ActivityTaskSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
