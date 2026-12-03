import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeDeliveryChannelsRequestSchema,
  DescribeDeliveryChannelsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribeDeliveryChannelsRouter = t.router({
  postXAmzTargetStarlingDoveServiceDescribeDeliveryChannels: t.procedure
    .input(DescribeDeliveryChannelsRequestSchema)
    .output(DescribeDeliveryChannelsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
