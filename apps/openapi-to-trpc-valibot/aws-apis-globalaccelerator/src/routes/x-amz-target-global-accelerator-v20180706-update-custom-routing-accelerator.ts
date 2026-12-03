import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateCustomRoutingAcceleratorRequestSchema,
  UpdateCustomRoutingAcceleratorResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingAcceleratorRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingAccelerator: t.procedure
    .input(UpdateCustomRoutingAcceleratorRequestSchema)
    .output(UpdateCustomRoutingAcceleratorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
