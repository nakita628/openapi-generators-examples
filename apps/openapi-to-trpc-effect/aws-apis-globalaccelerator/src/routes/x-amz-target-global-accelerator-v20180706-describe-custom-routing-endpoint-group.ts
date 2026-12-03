import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeCustomRoutingEndpointGroupRequestSchema,
  DescribeCustomRoutingEndpointGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingEndpointGroupRouter =
  t.router({
    postXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingEndpointGroup: t.procedure
      .input(Schema.toStandardSchemaV1(DescribeCustomRoutingEndpointGroupRequestSchema))
      .output(Schema.toStandardSchemaV1(DescribeCustomRoutingEndpointGroupResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
