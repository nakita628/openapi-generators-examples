import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RegisterAVSDeviceRequestSchema, RegisterAVSDeviceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessRegisterAVSDeviceRouter = t.router({
  postXAmzTargetAlexaForBusinessRegisterAVSDevice: t.procedure
    .input(Schema.toStandardSchemaV1(RegisterAVSDeviceRequestSchema))
    .output(Schema.toStandardSchemaV1(RegisterAVSDeviceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
