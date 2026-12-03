import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeviceConfigSchema, PciDeviceInfoSchema } from '../components'

const t = initTRPC.create()

export const vmAddDeviceRouter = t.router({
  putVmAddDevice: t.procedure
    .input(Schema.toStandardSchemaV1(DeviceConfigSchema))
    .output(Schema.toStandardSchemaV1(PciDeviceInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
