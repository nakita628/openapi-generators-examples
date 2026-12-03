import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateRateBasedRuleRequestSchema, UpdateRateBasedRuleResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128UpdateRateBasedRuleRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128UpdateRateBasedRule: t.procedure
    .input(UpdateRateBasedRuleRequestSchema)
    .output(UpdateRateBasedRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
