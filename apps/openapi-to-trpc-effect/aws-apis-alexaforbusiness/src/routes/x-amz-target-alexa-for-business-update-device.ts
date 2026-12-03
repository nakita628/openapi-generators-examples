import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateDeviceRequestSchema, UpdateDeviceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessUpdateDeviceRouter = t.router({
  postXAmzTargetAlexaForBusinessUpdateDevice: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateDeviceRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateDeviceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
