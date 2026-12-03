import { initTRPC, TRPCError } from '@trpc/server'
import { PciDeviceInfoSchema, VsockConfigSchema } from '../components'

const t = initTRPC.create()

export const vmAddVsockRouter = t.router({
  putVmAddVsock: t.procedure
    .input(VsockConfigSchema)
    .output(PciDeviceInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
