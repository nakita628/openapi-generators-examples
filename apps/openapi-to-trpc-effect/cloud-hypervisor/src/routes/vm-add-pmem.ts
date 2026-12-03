import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PciDeviceInfoSchema, PmemConfigSchema } from '../components'

const t = initTRPC.create()

export const vmAddPmemRouter = t.router({
  putVmAddPmem: t.procedure
    .input(Schema.toStandardSchemaV1(PmemConfigSchema))
    .output(Schema.toStandardSchemaV1(PciDeviceInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
