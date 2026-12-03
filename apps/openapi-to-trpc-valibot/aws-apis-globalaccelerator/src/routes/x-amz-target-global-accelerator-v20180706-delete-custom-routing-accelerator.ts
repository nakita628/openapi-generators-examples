import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteCustomRoutingAcceleratorRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingAcceleratorRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingAccelerator: t.procedure
    .input(DeleteCustomRoutingAcceleratorRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
