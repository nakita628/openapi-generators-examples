import { initTRPC, TRPCError } from '@trpc/server'
import { GetTriggerRequestSchema, GetTriggerResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetTriggerRouter = t.router({
  postXAmzTargetAWSGlueGetTrigger: t.procedure
    .input(GetTriggerRequestSchema)
    .output(GetTriggerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
