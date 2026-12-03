import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  FirewallRuleGroupAssociationStatusSchema,
  ListFirewallRuleGroupAssociationsResponseSchema,
  PrioritySchema,
  ResourceIdSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverListFirewallRuleGroupAssociationsRouter = t.router({
  postXAmzTargetRoute53ResolverListFirewallRuleGroupAssociations: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          FirewallRuleGroupId: v.intersect([
            ResourceIdSchema,
            v.pipe(
              v.any(),
              v.description(
                'The unique identifier of the firewall rule group that you want to retrieve the associations for. Leave this blank to retrieve associations for any rule group. ',
              ),
            ),
          ]),
          VpcId: v.intersect([
            ResourceIdSchema,
            v.pipe(
              v.any(),
              v.description(
                'The unique identifier of the VPC that you want to retrieve the associations for. Leave this blank to retrieve associations for any VPC. ',
              ),
            ),
          ]),
          Priority: v.intersect([
            PrioritySchema,
            v.pipe(
              v.any(),
              v.description(
                'The setting that determines the processing order of the rule group among the rule groups that are associated with a single VPC. DNS Firewall filters VPC traffic starting from the rule group with the lowest numeric priority setting. ',
              ),
            ),
          ]),
          Status: v.intersect([
            FirewallRuleGroupAssociationStatusSchema,
            v.pipe(
              v.any(),
              v.description(
                "The association <code>Status</code> setting that you want DNS Firewall to filter on for the list. If you don't specify this, then DNS Firewall returns all associations, regardless of status.",
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListFirewallRuleGroupAssociationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
