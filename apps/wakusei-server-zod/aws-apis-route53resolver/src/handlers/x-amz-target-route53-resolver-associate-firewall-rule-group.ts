import { os } from '@orpc/server'
import {
  AssociateFirewallRuleGroupRequestSchema,
  AssociateFirewallRuleGroupResponseSchema,
} from '../components'

export const postXAmzTargetRoute53ResolverAssociateFirewallRuleGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.AssociateFirewallRuleGroup',
    description:
      'Associates a <a>FirewallRuleGroup</a> with a VPC, to provide DNS filtering for the VPC. ',
    successDescription: 'Success',
  })
  .input(AssociateFirewallRuleGroupRequestSchema)
  .output(AssociateFirewallRuleGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
