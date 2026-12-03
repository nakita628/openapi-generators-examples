import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteFirewallManagerRuleGroupsRequestSchema,
  DeleteFirewallManagerRuleGroupsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729DeleteFirewallManagerRuleGroupsRouter = t.router({
  postXAmzTargetAWSWAF20190729DeleteFirewallManagerRuleGroups: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteFirewallManagerRuleGroupsRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteFirewallManagerRuleGroupsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
