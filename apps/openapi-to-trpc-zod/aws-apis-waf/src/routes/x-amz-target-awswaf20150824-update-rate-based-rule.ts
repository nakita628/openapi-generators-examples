import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateRateBasedRuleRequestSchema, UpdateRateBasedRuleResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824UpdateRateBasedRuleRouter = t.router({
  postXAmzTargetAWSWAF20150824UpdateRateBasedRule: t.procedure
    .input(UpdateRateBasedRuleRequestSchema)
    .output(UpdateRateBasedRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
