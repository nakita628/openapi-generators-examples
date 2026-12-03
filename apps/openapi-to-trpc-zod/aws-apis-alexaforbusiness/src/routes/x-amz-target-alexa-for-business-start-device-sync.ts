import { initTRPC, TRPCError } from '@trpc/server'
import { StartDeviceSyncRequestSchema, StartDeviceSyncResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessStartDeviceSyncRouter = t.router({
  postXAmzTargetAlexaForBusinessStartDeviceSync: t.procedure
    .input(StartDeviceSyncRequestSchema)
    .output(StartDeviceSyncResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
