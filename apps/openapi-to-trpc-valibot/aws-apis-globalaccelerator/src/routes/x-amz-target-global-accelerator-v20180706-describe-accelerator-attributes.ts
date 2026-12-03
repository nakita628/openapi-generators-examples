import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeAcceleratorAttributesRequestSchema,
  DescribeAcceleratorAttributesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706DescribeAcceleratorAttributesRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706DescribeAcceleratorAttributes: t.procedure
    .input(DescribeAcceleratorAttributesRequestSchema)
    .output(DescribeAcceleratorAttributesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
