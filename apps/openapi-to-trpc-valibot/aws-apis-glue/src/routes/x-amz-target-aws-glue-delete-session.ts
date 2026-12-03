import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteSessionRequestSchema, DeleteSessionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueDeleteSessionRouter = t.router({
  postXAmzTargetAWSGlueDeleteSession: t.procedure
    .input(DeleteSessionRequestSchema)
    .output(DeleteSessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
