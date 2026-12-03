import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListSubscribedRuleGroupsRequestSchema,
  ListSubscribedRuleGroupsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128ListSubscribedRuleGroupsRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128ListSubscribedRuleGroups: t.procedure
    .input(ListSubscribedRuleGroupsRequestSchema)
    .output(ListSubscribedRuleGroupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
