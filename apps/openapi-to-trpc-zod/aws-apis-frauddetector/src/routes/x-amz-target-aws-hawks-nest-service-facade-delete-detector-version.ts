import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteDetectorVersionRequestSchema,
  DeleteDetectorVersionResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeDeleteDetectorVersionRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeDeleteDetectorVersion: t.procedure
    .input(DeleteDetectorVersionRequestSchema)
    .output(DeleteDetectorVersionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
