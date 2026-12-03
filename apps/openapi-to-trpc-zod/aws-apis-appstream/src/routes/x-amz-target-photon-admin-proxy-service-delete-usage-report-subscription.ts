import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteUsageReportSubscriptionRequestSchema,
  DeleteUsageReportSubscriptionResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceDeleteUsageReportSubscriptionRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceDeleteUsageReportSubscription: t.procedure
    .input(DeleteUsageReportSubscriptionRequestSchema)
    .output(DeleteUsageReportSubscriptionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
