import { initTRPC, TRPCError } from '@trpc/server'
import { StopTriggerRequestSchema, StopTriggerResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueStopTriggerRouter = t.router({
  postXAmzTargetAWSGlueStopTrigger: t.procedure
    .input(StopTriggerRequestSchema)
    .output(StopTriggerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
