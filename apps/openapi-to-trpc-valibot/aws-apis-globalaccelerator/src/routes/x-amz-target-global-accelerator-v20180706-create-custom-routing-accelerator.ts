import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateCustomRoutingAcceleratorRequestSchema,
  CreateCustomRoutingAcceleratorResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingAcceleratorRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingAccelerator: t.procedure
    .input(CreateCustomRoutingAcceleratorRequestSchema)
    .output(CreateCustomRoutingAcceleratorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
