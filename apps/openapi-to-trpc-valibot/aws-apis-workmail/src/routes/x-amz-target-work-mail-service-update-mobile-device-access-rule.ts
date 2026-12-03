import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateMobileDeviceAccessRuleRequestSchema,
  UpdateMobileDeviceAccessRuleResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceUpdateMobileDeviceAccessRuleRouter = t.router({
  postXAmzTargetWorkMailServiceUpdateMobileDeviceAccessRule: t.procedure
    .input(UpdateMobileDeviceAccessRuleRequestSchema)
    .output(UpdateMobileDeviceAccessRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
