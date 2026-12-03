import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeDetectorRequestSchema, DescribeDetectorResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeDescribeDetectorRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeDescribeDetector: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeDetectorRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeDetectorResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
