import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetMobileDeviceAccessOverrideRequestSchema,
  GetMobileDeviceAccessOverrideResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceGetMobileDeviceAccessOverrideRouter = t.router({
  postXAmzTargetWorkMailServiceGetMobileDeviceAccessOverride: t.procedure
    .input(GetMobileDeviceAccessOverrideRequestSchema)
    .output(GetMobileDeviceAccessOverrideResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
