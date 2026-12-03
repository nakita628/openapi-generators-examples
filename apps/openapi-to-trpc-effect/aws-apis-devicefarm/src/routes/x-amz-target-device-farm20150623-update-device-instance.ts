import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateDeviceInstanceRequestSchema, UpdateDeviceInstanceResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623UpdateDeviceInstanceRouter = t.router({
  postXAmzTargetDeviceFarm20150623UpdateDeviceInstance: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateDeviceInstanceRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateDeviceInstanceResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
