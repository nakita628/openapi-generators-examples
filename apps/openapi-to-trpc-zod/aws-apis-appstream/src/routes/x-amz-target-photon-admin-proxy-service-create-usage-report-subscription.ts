import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateUsageReportSubscriptionRequestSchema,
  CreateUsageReportSubscriptionResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceCreateUsageReportSubscriptionRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceCreateUsageReportSubscription: t.procedure
    .input(CreateUsageReportSubscriptionRequestSchema)
    .output(CreateUsageReportSubscriptionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
