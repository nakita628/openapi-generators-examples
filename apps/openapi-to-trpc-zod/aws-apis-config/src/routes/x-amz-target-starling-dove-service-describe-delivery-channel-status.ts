import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeDeliveryChannelStatusRequestSchema,
  DescribeDeliveryChannelStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribeDeliveryChannelStatusRouter = t.router({
  postXAmzTargetStarlingDoveServiceDescribeDeliveryChannelStatus: t.procedure
    .input(DescribeDeliveryChannelStatusRequestSchema)
    .output(DescribeDeliveryChannelStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
