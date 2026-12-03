import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ActionSchema,
  ListFirewallRulesResponseSchema,
  PrioritySchema,
  ResourceIdSchema,
} from '../components'

export const postXAmzTargetRoute53ResolverListFirewallRules = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.ListFirewallRules',
    description:
      '<p>Retrieves the firewall rules that you have defined for the specified firewall rule group. DNS Firewall uses the rules in a rule group to filter DNS network traffic for a VPC. </p> <p>A single call might return only a partial list of the rules. For information, see <code>MaxResults</code>. </p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      FirewallRuleGroupId: v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier of the firewall rule group that you want to retrieve the rules for. ',
          ),
        ),
      ]),
      Priority: v.optional(
        v.intersect([
          PrioritySchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Optional additional filter for the rules to retrieve.</p> <p>The setting that determines the processing order of the rules in a rule group. DNS Firewall processes the rules in a rule group by order of priority, starting from the lowest setting.</p>',
            ),
          ),
        ]),
      ),
      Action: v.optional(
        v.intersect([
          ActionSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>Optional additional filter for the rules to retrieve.</p> <p>The action that DNS Firewall should take on a DNS query when it matches one of the domains in the rule's domain list:</p> <ul> <li> <p> <code>ALLOW</code> - Permit the request to go through.</p> </li> <li> <p> <code>ALERT</code> - Permit the request to go through but send an alert to the logs.</p> </li> <li> <p> <code>BLOCK</code> - Disallow the request. If this is specified, additional handling details are provided in the rule's <code>BlockResponse</code> setting. </p> </li> </ul>",
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListFirewallRulesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
