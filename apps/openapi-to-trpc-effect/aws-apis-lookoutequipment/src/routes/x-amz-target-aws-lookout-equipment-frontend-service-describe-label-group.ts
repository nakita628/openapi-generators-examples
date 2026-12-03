import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeLabelGroupRequestSchema, DescribeLabelGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceDescribeLabelGroupRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeLabelGroup: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeLabelGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeLabelGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
