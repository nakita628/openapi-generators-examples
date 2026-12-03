import { initTRPC, TRPCError } from '@trpc/server'
import { CreateRateBasedRuleRequestSchema, CreateRateBasedRuleResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824CreateRateBasedRuleRouter = t.router({
  postXAmzTargetAWSWAF20150824CreateRateBasedRule: t.procedure
    .input(CreateRateBasedRuleRequestSchema)
    .output(CreateRateBasedRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
