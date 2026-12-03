import { initTRPC, TRPCError } from '@trpc/server'
import { PutExternalModelRequestSchema, PutExternalModelResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadePutExternalModelRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadePutExternalModel: t.procedure
    .input(PutExternalModelRequestSchema)
    .output(PutExternalModelResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
