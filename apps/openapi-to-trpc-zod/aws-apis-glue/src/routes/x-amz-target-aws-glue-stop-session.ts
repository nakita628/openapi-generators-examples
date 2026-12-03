import { initTRPC, TRPCError } from '@trpc/server'
import { StopSessionRequestSchema, StopSessionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueStopSessionRouter = t.router({
  postXAmzTargetAWSGlueStopSession: t.procedure
    .input(StopSessionRequestSchema)
    .output(StopSessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
