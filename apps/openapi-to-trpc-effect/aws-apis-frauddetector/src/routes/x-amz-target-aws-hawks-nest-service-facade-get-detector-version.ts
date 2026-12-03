import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetDetectorVersionRequestSchema, GetDetectorVersionResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeGetDetectorVersionRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeGetDetectorVersion: t.procedure
    .input(Schema.toStandardSchemaV1(GetDetectorVersionRequestSchema))
    .output(Schema.toStandardSchemaV1(GetDetectorVersionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
