import { initTRPC, TRPCError } from '@trpc/server'
import { DiskConfigSchema, PciDeviceInfoSchema } from '../components'

const t = initTRPC.create()

export const vmAddDiskRouter = t.router({
  putVmAddDisk: t.procedure
    .input(DiskConfigSchema)
    .output(PciDeviceInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
