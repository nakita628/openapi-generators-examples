import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetDeviceRequestSchema, GetDeviceResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623GetDeviceRouter = t.router({
  postXAmzTargetDeviceFarm20150623GetDevice: t.procedure
    .input(Schema.toStandardSchemaV1(GetDeviceRequestSchema))
    .output(Schema.toStandardSchemaV1(GetDeviceResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
