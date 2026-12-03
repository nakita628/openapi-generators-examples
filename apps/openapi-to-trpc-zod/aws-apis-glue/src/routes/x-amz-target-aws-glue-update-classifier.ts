import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateClassifierRequestSchema, UpdateClassifierResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueUpdateClassifierRouter = t.router({
  postXAmzTargetAWSGlueUpdateClassifier: t.procedure
    .input(UpdateClassifierRequestSchema)
    .output(UpdateClassifierResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
