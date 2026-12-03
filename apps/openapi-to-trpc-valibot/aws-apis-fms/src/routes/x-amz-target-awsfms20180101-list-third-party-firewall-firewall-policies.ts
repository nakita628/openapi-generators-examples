import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ListThirdPartyFirewallFirewallPoliciesResponseSchema,
  ThirdPartyFirewallSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101ListThirdPartyFirewallFirewallPoliciesRouter = t.router({
  postXAmzTargetAWSFMS20180101ListThirdPartyFirewallFirewallPolicies: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ThirdPartyFirewall: v.intersect([
          ThirdPartyFirewallSchema,
          v.pipe(v.any(), v.description('The name of the third-party firewall vendor.')),
        ]),
      }),
    )
    .output(ListThirdPartyFirewallFirewallPoliciesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
