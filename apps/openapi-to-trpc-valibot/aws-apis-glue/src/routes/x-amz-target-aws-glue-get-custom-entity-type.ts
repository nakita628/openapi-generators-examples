import { initTRPC, TRPCError } from '@trpc/server'
import { GetCustomEntityTypeRequestSchema, GetCustomEntityTypeResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetCustomEntityTypeRouter = t.router({
  postXAmzTargetAWSGlueGetCustomEntityType: t.procedure
    .input(GetCustomEntityTypeRequestSchema)
    .output(GetCustomEntityTypeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
