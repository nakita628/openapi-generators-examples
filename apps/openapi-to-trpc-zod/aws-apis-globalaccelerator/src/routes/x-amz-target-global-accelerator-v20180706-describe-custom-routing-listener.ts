import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeCustomRoutingListenerRequestSchema,
  DescribeCustomRoutingListenerResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingListenerRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingListener: t.procedure
    .input(DescribeCustomRoutingListenerRequestSchema)
    .output(DescribeCustomRoutingListenerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
