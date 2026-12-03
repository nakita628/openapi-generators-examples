import { initTRPC, TRPCError } from '@trpc/server'
import { GetRateBasedRuleRequestSchema, GetRateBasedRuleResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128GetRateBasedRuleRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128GetRateBasedRule: t.procedure
    .input(GetRateBasedRuleRequestSchema)
    .output(GetRateBasedRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
