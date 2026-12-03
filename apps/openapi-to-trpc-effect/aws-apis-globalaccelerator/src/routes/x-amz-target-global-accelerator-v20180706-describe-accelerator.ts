import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeAcceleratorRequestSchema, DescribeAcceleratorResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706DescribeAcceleratorRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706DescribeAccelerator: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeAcceleratorRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeAcceleratorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
