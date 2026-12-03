import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateDevicePoolRequestSchema, UpdateDevicePoolResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623UpdateDevicePoolRouter = t.router({
  postXAmzTargetDeviceFarm20150623UpdateDevicePool: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateDevicePoolRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateDevicePoolResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
