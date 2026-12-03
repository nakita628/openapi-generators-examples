import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateDetectorVersionStatusRequestSchema,
  UpdateDetectorVersionStatusResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeUpdateDetectorVersionStatusRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeUpdateDetectorVersionStatus: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateDetectorVersionStatusRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateDetectorVersionStatusResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
