import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteTriggerRequestSchema, DeleteTriggerResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueDeleteTriggerRouter = t.router({
  postXAmzTargetAWSGlueDeleteTrigger: t.procedure
    .input(DeleteTriggerRequestSchema)
    .output(DeleteTriggerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
