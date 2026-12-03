import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeLabelRequestSchema, DescribeLabelResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceDescribeLabelRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeLabel: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeLabelRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeLabelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
