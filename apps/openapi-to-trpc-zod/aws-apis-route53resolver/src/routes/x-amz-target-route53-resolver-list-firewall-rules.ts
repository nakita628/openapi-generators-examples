import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ActionSchema,
  ListFirewallRulesResponseSchema,
  PrioritySchema,
  ResourceIdSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverListFirewallRulesRouter = t.router({
  postXAmzTargetRoute53ResolverListFirewallRules: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        FirewallRuleGroupId: z.intersection(
          ResourceIdSchema,
          z
            .any()
            .meta({
              description:
                'The unique identifier of the firewall rule group that you want to retrieve the rules for. ',
            }),
        ),
        Priority: z
          .intersection(
            PrioritySchema,
            z
              .any()
              .meta({
                description:
                  '<p>Optional additional filter for the rules to retrieve.</p> <p>The setting that determines the processing order of the rules in a rule group. DNS Firewall processes the rules in a rule group by order of priority, starting from the lowest setting.</p>',
              }),
          )
          .exactOptional(),
        Action: z
          .intersection(
            ActionSchema,
            z
              .any()
              .meta({
                description:
                  "<p>Optional additional filter for the rules to retrieve.</p> <p>The action that DNS Firewall should take on a DNS query when it matches one of the domains in the rule's domain list:</p> <ul> <li> <p> <code>ALLOW</code> - Permit the request to go through.</p> </li> <li> <p> <code>ALERT</code> - Permit the request to go through but send an alert to the logs.</p> </li> <li> <p> <code>BLOCK</code> - Disallow the request. If this is specified, additional handling details are provided in the rule's <code>BlockResponse</code> setting. </p> </li> </ul>",
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListFirewallRulesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
