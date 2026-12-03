import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DiskConfigSchema, PciDeviceInfoSchema } from '../components'

const t = initTRPC.create()

export const vmAddDiskRouter = t.router({
  putVmAddDisk: t.procedure
    .input(Schema.toStandardSchemaV1(DiskConfigSchema))
    .output(Schema.toStandardSchemaV1(PciDeviceInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
