import { initTRPC, TRPCError } from '@trpc/server'
import { GetRuleGroupRequestSchema, GetRuleGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128GetRuleGroupRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128GetRuleGroup: t.procedure
    .input(GetRuleGroupRequestSchema)
    .output(GetRuleGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
