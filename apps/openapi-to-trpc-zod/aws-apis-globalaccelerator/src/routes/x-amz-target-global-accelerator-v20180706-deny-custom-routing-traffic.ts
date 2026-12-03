import { initTRPC, TRPCError } from '@trpc/server'
import { DenyCustomRoutingTrafficRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706DenyCustomRoutingTrafficRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706DenyCustomRoutingTraffic: t.procedure
    .input(DenyCustomRoutingTrafficRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
