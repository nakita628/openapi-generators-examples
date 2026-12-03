import { initTRPC, TRPCError } from '@trpc/server'
import { FsConfigSchema, PciDeviceInfoSchema } from '../components'

const t = initTRPC.create()

export const vmAddFsRouter = t.router({
  putVmAddFs: t.procedure
    .input(FsConfigSchema)
    .output(PciDeviceInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
