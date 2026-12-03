import { initTRPC, TRPCError } from '@trpc/server'
import { GetClassifierRequestSchema, GetClassifierResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetClassifierRouter = t.router({
  postXAmzTargetAWSGlueGetClassifier: t.procedure
    .input(GetClassifierRequestSchema)
    .output(GetClassifierResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
