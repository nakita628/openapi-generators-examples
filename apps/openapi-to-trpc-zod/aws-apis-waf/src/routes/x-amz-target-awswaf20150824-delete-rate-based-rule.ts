import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteRateBasedRuleRequestSchema, DeleteRateBasedRuleResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824DeleteRateBasedRuleRouter = t.router({
  postXAmzTargetAWSWAF20150824DeleteRateBasedRule: t.procedure
    .input(DeleteRateBasedRuleRequestSchema)
    .output(DeleteRateBasedRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
