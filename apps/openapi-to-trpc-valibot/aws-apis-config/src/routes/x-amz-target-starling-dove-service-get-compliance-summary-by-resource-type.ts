import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetComplianceSummaryByResourceTypeRequestSchema,
  GetComplianceSummaryByResourceTypeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceGetComplianceSummaryByResourceTypeRouter = t.router({
  postXAmzTargetStarlingDoveServiceGetComplianceSummaryByResourceType: t.procedure
    .input(GetComplianceSummaryByResourceTypeRequestSchema)
    .output(GetComplianceSummaryByResourceTypeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
