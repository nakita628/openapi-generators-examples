import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateVTLDeviceTypeInputSchema, UpdateVTLDeviceTypeOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630UpdateVTLDeviceTypeRouter = t.router({
  postXAmzTargetStorageGateway20130630UpdateVTLDeviceType: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateVTLDeviceTypeInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateVTLDeviceTypeOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
