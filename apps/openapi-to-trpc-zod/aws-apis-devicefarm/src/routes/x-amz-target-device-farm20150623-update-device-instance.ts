import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateDeviceInstanceRequestSchema, UpdateDeviceInstanceResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623UpdateDeviceInstanceRouter = t.router({
  postXAmzTargetDeviceFarm20150623UpdateDeviceInstance: t.procedure
    .input(UpdateDeviceInstanceRequestSchema)
    .output(UpdateDeviceInstanceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
