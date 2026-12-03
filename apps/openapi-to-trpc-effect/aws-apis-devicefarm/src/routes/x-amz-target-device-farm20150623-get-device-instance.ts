import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetDeviceInstanceRequestSchema, GetDeviceInstanceResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623GetDeviceInstanceRouter = t.router({
  postXAmzTargetDeviceFarm20150623GetDeviceInstance: t.procedure
    .input(Schema.toStandardSchemaV1(GetDeviceInstanceRequestSchema))
    .output(Schema.toStandardSchemaV1(GetDeviceInstanceResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
