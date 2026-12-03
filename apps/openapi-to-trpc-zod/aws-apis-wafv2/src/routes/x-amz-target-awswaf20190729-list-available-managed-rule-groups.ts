import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListAvailableManagedRuleGroupsRequestSchema,
  ListAvailableManagedRuleGroupsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729ListAvailableManagedRuleGroupsRouter = t.router({
  postXAmzTargetAWSWAF20190729ListAvailableManagedRuleGroups: t.procedure
    .input(ListAvailableManagedRuleGroupsRequestSchema)
    .output(ListAvailableManagedRuleGroupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
