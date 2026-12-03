import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListFirewallRuleGroupsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverListFirewallRuleGroupsRouter = t.router({
  postXAmzTargetRoute53ResolverListFirewallRuleGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListFirewallRuleGroupsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
