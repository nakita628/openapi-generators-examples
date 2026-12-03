import { initTRPC, TRPCError } from '@trpc/server'
import { DeregisterDevicesRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeregisterDevicesRouter = t.router({
  postXAmzTargetSageMakerDeregisterDevices: t.procedure
    .input(DeregisterDevicesRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
