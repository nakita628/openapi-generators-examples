import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteDevicePoolRequestSchema, DeleteDevicePoolResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623DeleteDevicePoolRouter = t.router({
  postXAmzTargetDeviceFarm20150623DeleteDevicePool: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteDevicePoolRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteDevicePoolResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
