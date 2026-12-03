import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateRuleGroupRequestSchema, UpdateRuleGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729UpdateRuleGroupRouter = t.router({
  postXAmzTargetAWSWAF20190729UpdateRuleGroup: t.procedure
    .input(UpdateRuleGroupRequestSchema)
    .output(UpdateRuleGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
