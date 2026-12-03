import { initTRPC, TRPCError } from '@trpc/server'
import { PutDetectorRequestSchema, PutDetectorResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadePutDetectorRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadePutDetector: t.procedure
    .input(PutDetectorRequestSchema)
    .output(PutDetectorResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
