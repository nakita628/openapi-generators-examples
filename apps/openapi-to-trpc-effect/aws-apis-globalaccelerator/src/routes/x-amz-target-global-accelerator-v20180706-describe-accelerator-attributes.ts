import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeAcceleratorAttributesRequestSchema,
  DescribeAcceleratorAttributesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706DescribeAcceleratorAttributesRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706DescribeAcceleratorAttributes: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeAcceleratorAttributesRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeAcceleratorAttributesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
