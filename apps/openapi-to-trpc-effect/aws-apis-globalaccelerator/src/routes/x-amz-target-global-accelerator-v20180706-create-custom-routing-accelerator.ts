import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateCustomRoutingAcceleratorRequestSchema,
  CreateCustomRoutingAcceleratorResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingAcceleratorRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingAccelerator: t.procedure
    .input(Schema.toStandardSchemaV1(CreateCustomRoutingAcceleratorRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateCustomRoutingAcceleratorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
