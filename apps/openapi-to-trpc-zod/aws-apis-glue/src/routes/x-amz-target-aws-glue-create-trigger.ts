import { initTRPC, TRPCError } from '@trpc/server'
import { CreateTriggerRequestSchema, CreateTriggerResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueCreateTriggerRouter = t.router({
  postXAmzTargetAWSGlueCreateTrigger: t.procedure
    .input(CreateTriggerRequestSchema)
    .output(CreateTriggerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
