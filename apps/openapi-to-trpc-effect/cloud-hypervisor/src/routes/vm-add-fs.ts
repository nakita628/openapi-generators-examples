import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FsConfigSchema, PciDeviceInfoSchema } from '../components'

const t = initTRPC.create()

export const vmAddFsRouter = t.router({
  putVmAddFs: t.procedure
    .input(Schema.toStandardSchemaV1(FsConfigSchema))
    .output(Schema.toStandardSchemaV1(PciDeviceInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
