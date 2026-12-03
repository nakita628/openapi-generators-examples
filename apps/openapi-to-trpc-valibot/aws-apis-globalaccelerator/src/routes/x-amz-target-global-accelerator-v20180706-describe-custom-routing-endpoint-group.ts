import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeCustomRoutingEndpointGroupRequestSchema,
  DescribeCustomRoutingEndpointGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingEndpointGroupRouter =
  t.router({
    postXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingEndpointGroup: t.procedure
      .input(DescribeCustomRoutingEndpointGroupRequestSchema)
      .output(DescribeCustomRoutingEndpointGroupResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
