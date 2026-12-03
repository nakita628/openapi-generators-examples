import { initTRPC, TRPCError } from '@trpc/server'
import { GenericVhostUserConfigSchema, PciDeviceInfoSchema } from '../components'

const t = initTRPC.create()

export const vmAddGenericVhostUserRouter = t.router({
  putVmAddGenericVhostUser: t.procedure
    .input(GenericVhostUserConfigSchema)
    .output(PciDeviceInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
