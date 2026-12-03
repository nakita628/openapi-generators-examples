import { initTRPC, TRPCError } from '@trpc/server'
import { CreateAcceleratorRequestSchema, CreateAcceleratorResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706CreateAcceleratorRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706CreateAccelerator: t.procedure
    .input(CreateAcceleratorRequestSchema)
    .output(CreateAcceleratorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
