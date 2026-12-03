import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeDeliveryChannelsRequestSchema,
  DescribeDeliveryChannelsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribeDeliveryChannelsRouter = t.router({
  postXAmzTargetStarlingDoveServiceDescribeDeliveryChannels: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeDeliveryChannelsRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeDeliveryChannelsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
