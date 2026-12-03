import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateDevicesRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdateDevicesRouter = t.router({
  postXAmzTargetSageMakerUpdateDevices: t.procedure
    .input(UpdateDevicesRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
