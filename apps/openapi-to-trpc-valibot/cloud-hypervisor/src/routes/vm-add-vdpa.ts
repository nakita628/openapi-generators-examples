import { initTRPC, TRPCError } from '@trpc/server'
import { PciDeviceInfoSchema, VdpaConfigSchema } from '../components'

const t = initTRPC.create()

export const vmAddVdpaRouter = t.router({
  putVmAddVdpa: t.procedure
    .input(VdpaConfigSchema)
    .output(PciDeviceInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
