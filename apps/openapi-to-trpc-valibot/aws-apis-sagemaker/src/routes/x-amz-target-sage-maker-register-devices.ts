import { initTRPC, TRPCError } from '@trpc/server'
import { RegisterDevicesRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerRegisterDevicesRouter = t.router({
  postXAmzTargetSageMakerRegisterDevices: t.procedure
    .input(RegisterDevicesRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
