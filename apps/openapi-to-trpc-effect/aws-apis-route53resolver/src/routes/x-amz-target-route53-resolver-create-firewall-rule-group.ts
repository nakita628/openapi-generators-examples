import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateFirewallRuleGroupRequestSchema,
  CreateFirewallRuleGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverCreateFirewallRuleGroupRouter = t.router({
  postXAmzTargetRoute53ResolverCreateFirewallRuleGroup: t.procedure
    .input(Schema.toStandardSchemaV1(CreateFirewallRuleGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateFirewallRuleGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
