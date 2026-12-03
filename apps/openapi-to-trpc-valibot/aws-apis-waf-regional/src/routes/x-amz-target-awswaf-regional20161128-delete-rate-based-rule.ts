import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteRateBasedRuleRequestSchema, DeleteRateBasedRuleResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128DeleteRateBasedRuleRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128DeleteRateBasedRule: t.procedure
    .input(DeleteRateBasedRuleRequestSchema)
    .output(DeleteRateBasedRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
