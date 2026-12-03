import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateRuleGroupRequestSchema, UpdateRuleGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128UpdateRuleGroupRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128UpdateRuleGroup: t.procedure
    .input(UpdateRuleGroupRequestSchema)
    .output(UpdateRuleGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
