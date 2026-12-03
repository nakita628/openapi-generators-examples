import { initTRPC, TRPCError } from '@trpc/server'
import { GetDetectorVersionRequestSchema, GetDetectorVersionResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeGetDetectorVersionRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeGetDetectorVersion: t.procedure
    .input(GetDetectorVersionRequestSchema)
    .output(GetDetectorVersionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
