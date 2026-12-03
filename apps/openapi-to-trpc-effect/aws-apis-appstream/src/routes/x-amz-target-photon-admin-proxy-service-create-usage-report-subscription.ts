import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateUsageReportSubscriptionRequestSchema,
  CreateUsageReportSubscriptionResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceCreateUsageReportSubscriptionRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceCreateUsageReportSubscription: t.procedure
    .input(Schema.toStandardSchemaV1(CreateUsageReportSubscriptionRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateUsageReportSubscriptionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
