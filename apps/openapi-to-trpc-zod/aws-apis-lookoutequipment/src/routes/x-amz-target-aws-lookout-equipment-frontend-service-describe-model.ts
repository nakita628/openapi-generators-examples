import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeModelRequestSchema, DescribeModelResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceDescribeModelRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeModel: t.procedure
    .input(DescribeModelRequestSchema)
    .output(DescribeModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
