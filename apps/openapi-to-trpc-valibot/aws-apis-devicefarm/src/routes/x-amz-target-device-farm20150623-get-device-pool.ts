import { initTRPC, TRPCError } from '@trpc/server'
import { GetDevicePoolRequestSchema, GetDevicePoolResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623GetDevicePoolRouter = t.router({
  postXAmzTargetDeviceFarm20150623GetDevicePool: t.procedure
    .input(GetDevicePoolRequestSchema)
    .output(GetDevicePoolResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
