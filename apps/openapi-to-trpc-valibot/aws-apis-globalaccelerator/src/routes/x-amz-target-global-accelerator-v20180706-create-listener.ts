import { initTRPC, TRPCError } from '@trpc/server'
import { CreateListenerRequestSchema, CreateListenerResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706CreateListenerRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706CreateListener: t.procedure
    .input(CreateListenerRequestSchema)
    .output(CreateListenerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
