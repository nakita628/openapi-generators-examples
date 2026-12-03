import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeUsageReportSubscriptionsRequestSchema,
  DescribeUsageReportSubscriptionsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceDescribeUsageReportSubscriptionsRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceDescribeUsageReportSubscriptions: t.procedure
    .input(DescribeUsageReportSubscriptionsRequestSchema)
    .output(DescribeUsageReportSubscriptionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
