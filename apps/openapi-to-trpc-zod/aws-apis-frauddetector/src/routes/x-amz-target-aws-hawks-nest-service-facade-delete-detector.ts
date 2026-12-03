import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteDetectorRequestSchema, DeleteDetectorResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeDeleteDetectorRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeDeleteDetector: t.procedure
    .input(DeleteDetectorRequestSchema)
    .output(DeleteDetectorResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
