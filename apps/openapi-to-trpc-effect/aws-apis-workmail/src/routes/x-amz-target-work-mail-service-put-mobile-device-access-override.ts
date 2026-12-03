import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PutMobileDeviceAccessOverrideRequestSchema,
  PutMobileDeviceAccessOverrideResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServicePutMobileDeviceAccessOverrideRouter = t.router({
  postXAmzTargetWorkMailServicePutMobileDeviceAccessOverride: t.procedure
    .input(Schema.toStandardSchemaV1(PutMobileDeviceAccessOverrideRequestSchema))
    .output(Schema.toStandardSchemaV1(PutMobileDeviceAccessOverrideResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
