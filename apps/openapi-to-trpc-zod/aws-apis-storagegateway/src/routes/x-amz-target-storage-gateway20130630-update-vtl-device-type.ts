import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateVTLDeviceTypeInputSchema, UpdateVTLDeviceTypeOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630UpdateVTLDeviceTypeRouter = t.router({
  postXAmzTargetStorageGateway20130630UpdateVTLDeviceType: t.procedure
    .input(UpdateVTLDeviceTypeInputSchema)
    .output(UpdateVTLDeviceTypeOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
