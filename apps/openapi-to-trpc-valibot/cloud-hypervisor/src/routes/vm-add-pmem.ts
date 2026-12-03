import { initTRPC, TRPCError } from '@trpc/server'
import { PciDeviceInfoSchema, PmemConfigSchema } from '../components'

const t = initTRPC.create()

export const vmAddPmemRouter = t.router({
  putVmAddPmem: t.procedure
    .input(PmemConfigSchema)
    .output(PciDeviceInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
