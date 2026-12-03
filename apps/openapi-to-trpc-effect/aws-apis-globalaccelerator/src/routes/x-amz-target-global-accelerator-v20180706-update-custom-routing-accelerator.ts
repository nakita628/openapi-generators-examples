import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateCustomRoutingAcceleratorRequestSchema,
  UpdateCustomRoutingAcceleratorResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingAcceleratorRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingAccelerator: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateCustomRoutingAcceleratorRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateCustomRoutingAcceleratorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
