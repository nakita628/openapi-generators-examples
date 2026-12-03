import { initTRPC, TRPCError } from '@trpc/server'
import { PciDeviceInfoSchema, VmAddUserDeviceSchema } from '../components'

const t = initTRPC.create()

export const vmAddUserDeviceRouter = t.router({
  putVmAddUserDevice: t.procedure
    .input(VmAddUserDeviceSchema)
    .output(PciDeviceInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
