import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateDetectorVersionMetadataRequestSchema,
  UpdateDetectorVersionMetadataResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeUpdateDetectorVersionMetadataRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeUpdateDetectorVersionMetadata: t.procedure
    .input(UpdateDetectorVersionMetadataRequestSchema)
    .output(UpdateDetectorVersionMetadataResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
