import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeDatasetRequestSchema, DescribeDatasetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceDescribeDatasetRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeDataset: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeDatasetRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeDatasetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
