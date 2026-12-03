import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetDevicePoolRequestSchema, GetDevicePoolResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623GetDevicePoolRouter = t.router({
  postXAmzTargetDeviceFarm20150623GetDevicePool: t.procedure
    .input(Schema.toStandardSchemaV1(GetDevicePoolRequestSchema))
    .output(Schema.toStandardSchemaV1(GetDevicePoolResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
