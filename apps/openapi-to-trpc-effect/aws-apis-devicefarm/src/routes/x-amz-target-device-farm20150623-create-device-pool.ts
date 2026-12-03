import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateDevicePoolRequestSchema, CreateDevicePoolResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623CreateDevicePoolRouter = t.router({
  postXAmzTargetDeviceFarm20150623CreateDevicePool: t.procedure
    .input(Schema.toStandardSchemaV1(CreateDevicePoolRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateDevicePoolResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
