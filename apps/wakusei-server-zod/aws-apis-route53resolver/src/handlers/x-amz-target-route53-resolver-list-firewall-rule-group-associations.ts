import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      FirewallRuleGroupId: z
        .intersection(
          ResourceIdSchema,
          z
            .any()
            .meta({
              description:
                'The unique identifier of the firewall rule group that you want to retrieve the associations for. Leave this blank to retrieve associations for any rule group. ',
            }),
        )
        .exactOptional(),
      VpcId: z
        .intersection(
          ResourceIdSchema,
          z
            .any()
            .meta({
              description:
                'The unique identifier of the VPC that you want to retrieve the associations for. Leave this blank to retrieve associations for any VPC. ',
            }),
        )
        .exactOptional(),
      Priority: z
        .intersection(
          PrioritySchema,
          z
            .any()
            .meta({
              description:
                'The setting that determines the processing order of the rule group among the rule groups that are associated with a single VPC. DNS Firewall filters VPC traffic starting from the rule group with the lowest numeric priority setting. ',
            }),
        )
        .exactOptional(),
      Status: z
        .intersection(
          FirewallRuleGroupAssociationStatusSchema,
          z
            .any()
            .meta({
              description:
                "The association <code>Status</code> setting that you want DNS Firewall to filter on for the list. If you don't specify this, then DNS Firewall returns all associations, regardless of status.",
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListFirewallRuleGroupAssociationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
