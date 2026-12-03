import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateDetectorVersionRequestSchema,
  CreateDetectorVersionResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeCreateDetectorVersionRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeCreateDetectorVersion: t.procedure
    .input(CreateDetectorVersionRequestSchema)
    .output(CreateDetectorVersionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
