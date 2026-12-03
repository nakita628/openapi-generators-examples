import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetDevicePoolCompatibilityRequestSchema,
  GetDevicePoolCompatibilityResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623GetDevicePoolCompatibilityRouter = t.router({
  postXAmzTargetDeviceFarm20150623GetDevicePoolCompatibility: t.procedure
    .input(Schema.toStandardSchemaV1(GetDevicePoolCompatibilityRequestSchema))
    .output(Schema.toStandardSchemaV1(GetDevicePoolCompatibilityResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
