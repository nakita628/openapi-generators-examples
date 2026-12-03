import { initTRPC, TRPCError } from '@trpc/server'
import { GetSessionRequestSchema, GetSessionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetSessionRouter = t.router({
  postXAmzTargetAWSGlueGetSession: t.procedure
    .input(GetSessionRequestSchema)
    .output(GetSessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
