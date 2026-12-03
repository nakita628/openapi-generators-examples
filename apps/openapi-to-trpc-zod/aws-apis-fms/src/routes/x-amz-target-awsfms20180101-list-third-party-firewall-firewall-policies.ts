import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListThirdPartyFirewallFirewallPoliciesResponseSchema,
  ThirdPartyFirewallSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101ListThirdPartyFirewallFirewallPoliciesRouter = t.router({
  postXAmzTargetAWSFMS20180101ListThirdPartyFirewallFirewallPolicies: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ThirdPartyFirewall: z.intersection(
          ThirdPartyFirewallSchema,
          z.any().meta({ description: 'The name of the third-party firewall vendor.' }),
        ),
      }),
    )
    .output(ListThirdPartyFirewallFirewallPoliciesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
