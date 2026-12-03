import { initTRPC, TRPCError } from '@trpc/server'
import { CreateMLTransformRequestSchema, CreateMLTransformResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueCreateMLTransformRouter = t.router({
  postXAmzTargetAWSGlueCreateMLTransform: t.procedure
    .input(CreateMLTransformRequestSchema)
    .output(CreateMLTransformResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
