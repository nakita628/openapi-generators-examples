import { os } from '@orpc/server'
import {
  GetFirewallRuleGroupAssociationRequestSchema,
  GetFirewallRuleGroupAssociationResponseSchema,
} from '../components'

export const postXAmzTargetRoute53ResolverGetFirewallRuleGroupAssociation = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.GetFirewallRuleGroupAssociation',
    description:
      'Retrieves a firewall rule group association, which enables DNS filtering for a VPC with one rule group. A VPC can have more than one firewall rule group association, and a rule group can be associated with more than one VPC.',
    successDescription: 'Success',
  })
  .input(GetFirewallRuleGroupAssociationRequestSchema)
  .output(GetFirewallRuleGroupAssociationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
