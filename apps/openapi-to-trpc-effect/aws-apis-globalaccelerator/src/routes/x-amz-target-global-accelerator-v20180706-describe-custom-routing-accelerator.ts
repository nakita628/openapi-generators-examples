import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeCustomRoutingAcceleratorRequestSchema,
  DescribeCustomRoutingAcceleratorResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingAcceleratorRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingAccelerator: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeCustomRoutingAcceleratorRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeCustomRoutingAcceleratorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
