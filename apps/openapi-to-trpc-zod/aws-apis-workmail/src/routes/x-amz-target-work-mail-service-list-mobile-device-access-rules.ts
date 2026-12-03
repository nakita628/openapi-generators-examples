import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListMobileDeviceAccessRulesRequestSchema,
  ListMobileDeviceAccessRulesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceListMobileDeviceAccessRulesRouter = t.router({
  postXAmzTargetWorkMailServiceListMobileDeviceAccessRules: t.procedure
    .input(ListMobileDeviceAccessRulesRequestSchema)
    .output(ListMobileDeviceAccessRulesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
