import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutDetectorRequestSchema, PutDetectorResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadePutDetectorRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadePutDetector: t.procedure
    .input(Schema.toStandardSchemaV1(PutDetectorRequestSchema))
    .output(Schema.toStandardSchemaV1(PutDetectorResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
