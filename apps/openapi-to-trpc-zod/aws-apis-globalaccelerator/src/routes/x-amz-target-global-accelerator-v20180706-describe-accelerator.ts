import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeAcceleratorRequestSchema, DescribeAcceleratorResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706DescribeAcceleratorRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706DescribeAccelerator: t.procedure
    .input(DescribeAcceleratorRequestSchema)
    .output(DescribeAcceleratorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
