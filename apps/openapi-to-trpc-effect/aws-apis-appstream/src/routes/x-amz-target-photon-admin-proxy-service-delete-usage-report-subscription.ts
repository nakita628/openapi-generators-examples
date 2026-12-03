import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteUsageReportSubscriptionRequestSchema,
  DeleteUsageReportSubscriptionResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceDeleteUsageReportSubscriptionRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceDeleteUsageReportSubscription: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteUsageReportSubscriptionRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteUsageReportSubscriptionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
