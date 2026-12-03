import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetMobileDeviceAccessOverrideRequestSchema,
  GetMobileDeviceAccessOverrideResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceGetMobileDeviceAccessOverrideRouter = t.router({
  postXAmzTargetWorkMailServiceGetMobileDeviceAccessOverride: t.procedure
    .input(Schema.toStandardSchemaV1(GetMobileDeviceAccessOverrideRequestSchema))
    .output(Schema.toStandardSchemaV1(GetMobileDeviceAccessOverrideResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
