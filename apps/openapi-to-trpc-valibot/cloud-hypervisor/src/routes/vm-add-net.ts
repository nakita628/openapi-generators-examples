import { initTRPC, TRPCError } from '@trpc/server'
import { NetConfigSchema, PciDeviceInfoSchema } from '../components'

const t = initTRPC.create()

export const vmAddNetRouter = t.router({
  putVmAddNet: t.procedure
    .input(NetConfigSchema)
    .output(PciDeviceInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
