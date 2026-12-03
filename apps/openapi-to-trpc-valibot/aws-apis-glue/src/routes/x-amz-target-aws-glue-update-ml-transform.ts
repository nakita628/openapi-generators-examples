import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateMLTransformRequestSchema, UpdateMLTransformResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueUpdateMLTransformRouter = t.router({
  postXAmzTargetAWSGlueUpdateMLTransform: t.procedure
    .input(UpdateMLTransformRequestSchema)
    .output(UpdateMLTransformResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
