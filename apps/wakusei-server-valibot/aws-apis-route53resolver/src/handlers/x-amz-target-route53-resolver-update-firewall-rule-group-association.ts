import { os } from '@orpc/server'
import {
  UpdateFirewallRuleGroupAssociationRequestSchema,
  UpdateFirewallRuleGroupAssociationResponseSchema,
} from '../components'

export const postXAmzTargetRoute53ResolverUpdateFirewallRuleGroupAssociation = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.UpdateFirewallRuleGroupAssociation',
    description:
      'Changes the association of a <a>FirewallRuleGroup</a> with a VPC. The association enables DNS filtering for the VPC. ',
    successDescription: 'Success',
  })
  .input(UpdateFirewallRuleGroupAssociationRequestSchema)
  .output(UpdateFirewallRuleGroupAssociationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
