import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteMLTransformRequestSchema, DeleteMLTransformResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueDeleteMLTransformRouter = t.router({
  postXAmzTargetAWSGlueDeleteMLTransform: t.procedure
    .input(DeleteMLTransformRequestSchema)
    .output(DeleteMLTransformResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
