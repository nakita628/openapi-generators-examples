import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeDeliveryChannelStatusRequestSchema,
  DescribeDeliveryChannelStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribeDeliveryChannelStatusRouter = t.router({
  postXAmzTargetStarlingDoveServiceDescribeDeliveryChannelStatus: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeDeliveryChannelStatusRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeDeliveryChannelStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
