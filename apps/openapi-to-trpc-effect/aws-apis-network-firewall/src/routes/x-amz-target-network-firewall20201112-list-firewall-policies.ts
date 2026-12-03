import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListFirewallPoliciesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112ListFirewallPoliciesRouter = t.router({
  postXAmzTargetNetworkFirewall20201112ListFirewallPolicies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListFirewallPoliciesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
