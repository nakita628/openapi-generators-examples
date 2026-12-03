import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeCustomRoutingAcceleratorRequestSchema,
  DescribeCustomRoutingAcceleratorResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingAcceleratorRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingAccelerator: t.procedure
    .input(DescribeCustomRoutingAcceleratorRequestSchema)
    .output(DescribeCustomRoutingAcceleratorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
