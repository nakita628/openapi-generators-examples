import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateDetectorVersionMetadataRequestSchema,
  UpdateDetectorVersionMetadataResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeUpdateDetectorVersionMetadataRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeUpdateDetectorVersionMetadata: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateDetectorVersionMetadataRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateDetectorVersionMetadataResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
