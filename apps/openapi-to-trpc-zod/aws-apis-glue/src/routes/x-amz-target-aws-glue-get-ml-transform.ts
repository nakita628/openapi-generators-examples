import { initTRPC, TRPCError } from '@trpc/server'
import { GetMLTransformRequestSchema, GetMLTransformResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetMLTransformRouter = t.router({
  postXAmzTargetAWSGlueGetMLTransform: t.procedure
    .input(GetMLTransformRequestSchema)
    .output(GetMLTransformResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
