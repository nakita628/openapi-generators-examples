import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeLabelRequestSchema, DescribeLabelResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceDescribeLabelRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeLabel: t.procedure
    .input(DescribeLabelRequestSchema)
    .output(DescribeLabelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
