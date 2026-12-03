import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  FirewallRuleGroupAssociationStatusSchema,
  ListFirewallRuleGroupAssociationsResponseSchema,
  PrioritySchema,
  ResourceIdSchema,
} from '../components'

export const postXAmzTargetRoute53ResolverListFirewallRuleGroupAssociations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.ListFirewallRuleGroupAssociations',
    description:
      '<p>Retrieves the firewall rule group associations that you have defined. Each association enables DNS filtering for a VPC with one rule group. </p> <p>A single call might return only a partial list of the associations. For information, see <code>MaxResults</code>. </p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'FirewallRuleGroupId?': type(ResourceIdSchema).and(
        type('unknown').describe(
          'The unique identifier of the firewall rule group that you want to retrieve the associations for. Leave this blank to retrieve associations for any rule group. ',
        ),
      ),
      'VpcId?': type(ResourceIdSchema).and(
        type('unknown').describe(
          'The unique identifier of the VPC that you want to retrieve the associations for. Leave this blank to retrieve associations for any VPC. ',
        ),
      ),
      'Priority?': type(PrioritySchema).and(
        type('unknown').describe(
          'The setting that determines the processing order of the rule group among the rule groups that are associated with a single VPC. DNS Firewall filters VPC traffic starting from the rule group with the lowest numeric priority setting. ',
        ),
      ),
      'Status?': type(FirewallRuleGroupAssociationStatusSchema).and(
        type('unknown').describe(
          "The association <code>Status</code> setting that you want DNS Firewall to filter on for the list. If you don't specify this, then DNS Firewall returns all associations, regardless of status.",
        ),
      ),
    }),
  )
  .output(ListFirewallRuleGroupAssociationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
