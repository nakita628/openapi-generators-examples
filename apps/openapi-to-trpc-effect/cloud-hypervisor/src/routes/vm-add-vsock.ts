import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PciDeviceInfoSchema, VsockConfigSchema } from '../components'

const t = initTRPC.create()

export const vmAddVsockRouter = t.router({
  putVmAddVsock: t.procedure
    .input(Schema.toStandardSchemaV1(VsockConfigSchema))
    .output(Schema.toStandardSchemaV1(PciDeviceInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
