import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListActivatedRulesInRuleGroupRequestSchema,
  ListActivatedRulesInRuleGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824ListActivatedRulesInRuleGroupRouter = t.router({
  postXAmzTargetAWSWAF20150824ListActivatedRulesInRuleGroup: t.procedure
    .input(ListActivatedRulesInRuleGroupRequestSchema)
    .output(ListActivatedRulesInRuleGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
