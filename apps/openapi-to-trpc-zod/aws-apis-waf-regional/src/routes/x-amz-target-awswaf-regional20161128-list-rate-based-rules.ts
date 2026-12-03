import { initTRPC, TRPCError } from '@trpc/server'
import { ListRateBasedRulesRequestSchema, ListRateBasedRulesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128ListRateBasedRulesRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128ListRateBasedRules: t.procedure
    .input(ListRateBasedRulesRequestSchema)
    .output(ListRateBasedRulesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
