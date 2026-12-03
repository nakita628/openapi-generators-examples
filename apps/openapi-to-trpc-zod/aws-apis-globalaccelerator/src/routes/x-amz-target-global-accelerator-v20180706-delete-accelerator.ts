import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteAcceleratorRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706DeleteAcceleratorRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706DeleteAccelerator: t.procedure
    .input(DeleteAcceleratorRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
