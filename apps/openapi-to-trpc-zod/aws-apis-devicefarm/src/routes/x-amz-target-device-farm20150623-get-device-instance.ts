import { initTRPC, TRPCError } from '@trpc/server'
import { GetDeviceInstanceRequestSchema, GetDeviceInstanceResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623GetDeviceInstanceRouter = t.router({
  postXAmzTargetDeviceFarm20150623GetDeviceInstance: t.procedure
    .input(GetDeviceInstanceRequestSchema)
    .output(GetDeviceInstanceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
