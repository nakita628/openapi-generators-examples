import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteClassifierRequestSchema, DeleteClassifierResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueDeleteClassifierRouter = t.router({
  postXAmzTargetAWSGlueDeleteClassifier: t.procedure
    .input(DeleteClassifierRequestSchema)
    .output(DeleteClassifierResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
