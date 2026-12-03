import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GenericVhostUserConfigSchema, PciDeviceInfoSchema } from '../components'

const t = initTRPC.create()

export const vmAddGenericVhostUserRouter = t.router({
  putVmAddGenericVhostUser: t.procedure
    .input(Schema.toStandardSchemaV1(GenericVhostUserConfigSchema))
    .output(Schema.toStandardSchemaV1(PciDeviceInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
