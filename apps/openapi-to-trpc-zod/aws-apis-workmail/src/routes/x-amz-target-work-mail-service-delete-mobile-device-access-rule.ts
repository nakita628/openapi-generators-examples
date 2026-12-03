import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteMobileDeviceAccessRuleRequestSchema,
  DeleteMobileDeviceAccessRuleResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceDeleteMobileDeviceAccessRuleRouter = t.router({
  postXAmzTargetWorkMailServiceDeleteMobileDeviceAccessRule: t.procedure
    .input(DeleteMobileDeviceAccessRuleRequestSchema)
    .output(DeleteMobileDeviceAccessRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
