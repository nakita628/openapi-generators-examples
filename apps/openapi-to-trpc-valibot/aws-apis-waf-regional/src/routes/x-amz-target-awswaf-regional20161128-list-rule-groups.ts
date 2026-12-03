import { initTRPC, TRPCError } from '@trpc/server'
import { ListRuleGroupsRequestSchema, ListRuleGroupsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128ListRuleGroupsRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128ListRuleGroups: t.procedure
    .input(ListRuleGroupsRequestSchema)
    .output(ListRuleGroupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
