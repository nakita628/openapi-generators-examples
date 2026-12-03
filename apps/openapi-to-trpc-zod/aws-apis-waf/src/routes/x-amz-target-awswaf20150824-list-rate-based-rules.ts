import { initTRPC, TRPCError } from '@trpc/server'
import { ListRateBasedRulesRequestSchema, ListRateBasedRulesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824ListRateBasedRulesRouter = t.router({
  postXAmzTargetAWSWAF20150824ListRateBasedRules: t.procedure
    .input(ListRateBasedRulesRequestSchema)
    .output(ListRateBasedRulesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
