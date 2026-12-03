import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateListenerRequestSchema, UpdateListenerResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706UpdateListenerRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706UpdateListener: t.procedure
    .input(UpdateListenerRequestSchema)
    .output(UpdateListenerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
