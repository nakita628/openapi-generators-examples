import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeListenerRequestSchema, DescribeListenerResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706DescribeListenerRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706DescribeListener: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeListenerRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeListenerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
