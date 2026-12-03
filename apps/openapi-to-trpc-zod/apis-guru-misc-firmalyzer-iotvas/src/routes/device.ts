import { initTRPC, TRPCError } from '@trpc/server'
import { DeviceFeaturesSchema, DeviceInfoSchema } from '../components'

const t = initTRPC.create()

export const deviceRouter = t.router({
  postDeviceDetect: t.procedure
    .input(DeviceFeaturesSchema)
    .output(DeviceInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
