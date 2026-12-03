import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeCustomRoutingAcceleratorAttributesRequestSchema,
  DescribeCustomRoutingAcceleratorAttributesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingAcceleratorAttributesRouter =
  t.router({
    postXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingAcceleratorAttributes: t.procedure
      .input(Schema.toStandardSchemaV1(DescribeCustomRoutingAcceleratorAttributesRequestSchema))
      .output(Schema.toStandardSchemaV1(DescribeCustomRoutingAcceleratorAttributesResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
