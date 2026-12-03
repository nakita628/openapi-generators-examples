import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteDeviceRequestSchema, DeleteDeviceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessDeleteDeviceRouter = t.router({
  postXAmzTargetAlexaForBusinessDeleteDevice: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteDeviceRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteDeviceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
