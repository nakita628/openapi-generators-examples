import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeCustomRoutingListenerRequestSchema,
  DescribeCustomRoutingListenerResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingListenerRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingListener: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeCustomRoutingListenerRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeCustomRoutingListenerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
