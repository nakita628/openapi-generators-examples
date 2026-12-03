import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeviceFeaturesSchema, DeviceInfoSchema } from '../components'

const t = initTRPC.create()

export const deviceRouter = t.router({
  postDeviceDetect: t.procedure
    .input(Schema.toStandardSchemaV1(DeviceFeaturesSchema))
    .output(Schema.toStandardSchemaV1(DeviceInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
