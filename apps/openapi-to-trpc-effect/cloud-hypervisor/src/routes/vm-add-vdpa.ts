import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PciDeviceInfoSchema, VdpaConfigSchema } from '../components'

const t = initTRPC.create()

export const vmAddVdpaRouter = t.router({
  putVmAddVdpa: t.procedure
    .input(Schema.toStandardSchemaV1(VdpaConfigSchema))
    .output(Schema.toStandardSchemaV1(PciDeviceInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
