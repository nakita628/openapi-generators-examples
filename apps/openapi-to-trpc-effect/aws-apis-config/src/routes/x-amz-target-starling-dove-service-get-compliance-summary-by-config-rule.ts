import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetComplianceSummaryByConfigRuleResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceGetComplianceSummaryByConfigRuleRouter = t.router({
  postXAmzTargetStarlingDoveServiceGetComplianceSummaryByConfigRule: t.procedure
    .output(Schema.toStandardSchemaV1(GetComplianceSummaryByConfigRuleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
