import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeEndpointGroupRequestSchema,
  DescribeEndpointGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706DescribeEndpointGroupRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706DescribeEndpointGroup: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeEndpointGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeEndpointGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
