import { initTRPC, TRPCError } from '@trpc/server'
import { CreateClassifierRequestSchema, CreateClassifierResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueCreateClassifierRouter = t.router({
  postXAmzTargetAWSGlueCreateClassifier: t.procedure
    .input(CreateClassifierRequestSchema)
    .output(CreateClassifierResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
