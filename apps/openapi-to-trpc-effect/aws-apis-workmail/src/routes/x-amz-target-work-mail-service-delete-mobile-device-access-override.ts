import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteMobileDeviceAccessOverrideRequestSchema,
  DeleteMobileDeviceAccessOverrideResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceDeleteMobileDeviceAccessOverrideRouter = t.router({
  postXAmzTargetWorkMailServiceDeleteMobileDeviceAccessOverride: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteMobileDeviceAccessOverrideRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteMobileDeviceAccessOverrideResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
