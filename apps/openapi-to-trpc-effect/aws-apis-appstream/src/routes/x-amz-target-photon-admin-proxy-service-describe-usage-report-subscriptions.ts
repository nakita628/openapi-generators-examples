import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeUsageReportSubscriptionsRequestSchema,
  DescribeUsageReportSubscriptionsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceDescribeUsageReportSubscriptionsRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceDescribeUsageReportSubscriptions: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeUsageReportSubscriptionsRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeUsageReportSubscriptionsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
