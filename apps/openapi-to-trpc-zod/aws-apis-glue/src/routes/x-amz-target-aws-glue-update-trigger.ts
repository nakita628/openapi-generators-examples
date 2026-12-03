import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateTriggerRequestSchema, UpdateTriggerResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueUpdateTriggerRouter = t.router({
  postXAmzTargetAWSGlueUpdateTrigger: t.procedure
    .input(UpdateTriggerRequestSchema)
    .output(UpdateTriggerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
