import { initTRPC, TRPCError } from '@trpc/server'
import { ListDeviceInstancesRequestSchema, ListDeviceInstancesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623ListDeviceInstancesRouter = t.router({
  postXAmzTargetDeviceFarm20150623ListDeviceInstances: t.procedure
    .input(ListDeviceInstancesRequestSchema)
    .output(ListDeviceInstancesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
