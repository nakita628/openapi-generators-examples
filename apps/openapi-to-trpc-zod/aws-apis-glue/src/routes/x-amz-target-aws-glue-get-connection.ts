import { initTRPC, TRPCError } from '@trpc/server'
import { GetConnectionRequestSchema, GetConnectionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetConnectionRouter = t.router({
  postXAmzTargetAWSGlueGetConnection: t.procedure
    .input(GetConnectionRequestSchema)
    .output(GetConnectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
