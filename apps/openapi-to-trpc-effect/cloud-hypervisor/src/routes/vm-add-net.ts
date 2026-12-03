import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { NetConfigSchema, PciDeviceInfoSchema } from '../components'

const t = initTRPC.create()

export const vmAddNetRouter = t.router({
  putVmAddNet: t.procedure
    .input(Schema.toStandardSchemaV1(NetConfigSchema))
    .output(Schema.toStandardSchemaV1(PciDeviceInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
