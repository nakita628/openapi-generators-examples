import { os } from '@orpc/server'
import {
  CreateFirewallRuleGroupRequestSchema,
  CreateFirewallRuleGroupResponseSchema,
} from '../components'

export const postXAmzTargetRoute53ResolverCreateFirewallRuleGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.CreateFirewallRuleGroup',
    description:
      'Creates an empty DNS Firewall rule group for filtering DNS network traffic in a VPC. You can add rules to the new rule group by calling <a>CreateFirewallRule</a>. ',
    successDescription: 'Success',
  })
  .input(CreateFirewallRuleGroupRequestSchema)
  .output(CreateFirewallRuleGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
