import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateCustomRoutingListenerRequestSchema,
  UpdateCustomRoutingListenerResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingListenerRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingListener: t.procedure
    .input(UpdateCustomRoutingListenerRequestSchema)
    .output(UpdateCustomRoutingListenerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
