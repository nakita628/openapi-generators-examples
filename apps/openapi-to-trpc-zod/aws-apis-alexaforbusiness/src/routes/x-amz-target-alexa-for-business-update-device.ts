import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateDeviceRequestSchema, UpdateDeviceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessUpdateDeviceRouter = t.router({
  postXAmzTargetAlexaForBusinessUpdateDevice: t.procedure
    .input(UpdateDeviceRequestSchema)
    .output(UpdateDeviceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
