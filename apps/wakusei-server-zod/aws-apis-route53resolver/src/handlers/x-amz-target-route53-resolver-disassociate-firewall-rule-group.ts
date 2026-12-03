import { os } from '@orpc/server'
import {
  DisassociateFirewallRuleGroupRequestSchema,
  DisassociateFirewallRuleGroupResponseSchema,
} from '../components'

export const postXAmzTargetRoute53ResolverDisassociateFirewallRuleGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.DisassociateFirewallRuleGroup',
    description:
      'Disassociates a <a>FirewallRuleGroup</a> from a VPC, to remove DNS filtering from the VPC. ',
    successDescription: 'Success',
  })
  .input(DisassociateFirewallRuleGroupRequestSchema)
  .output(DisassociateFirewallRuleGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
