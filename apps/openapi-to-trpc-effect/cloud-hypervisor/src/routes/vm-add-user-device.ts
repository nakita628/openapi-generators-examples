import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PciDeviceInfoSchema, VmAddUserDeviceSchema } from '../components'

const t = initTRPC.create()

export const vmAddUserDeviceRouter = t.router({
  putVmAddUserDevice: t.procedure
    .input(Schema.toStandardSchemaV1(VmAddUserDeviceSchema))
    .output(Schema.toStandardSchemaV1(PciDeviceInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
