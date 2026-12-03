import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateMobileDeviceAccessRuleRequestSchema,
  CreateMobileDeviceAccessRuleResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceCreateMobileDeviceAccessRuleRouter = t.router({
  postXAmzTargetWorkMailServiceCreateMobileDeviceAccessRule: t.procedure
    .input(CreateMobileDeviceAccessRuleRequestSchema)
    .output(CreateMobileDeviceAccessRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
