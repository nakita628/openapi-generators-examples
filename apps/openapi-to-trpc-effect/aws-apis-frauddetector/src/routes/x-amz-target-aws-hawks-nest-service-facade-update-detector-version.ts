import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateDetectorVersionRequestSchema,
  UpdateDetectorVersionResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeUpdateDetectorVersionRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeUpdateDetectorVersion: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateDetectorVersionRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateDetectorVersionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
