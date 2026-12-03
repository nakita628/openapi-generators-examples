import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeModelRequestSchema, DescribeModelResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceDescribeModelRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeModel: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeModelRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeModelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
