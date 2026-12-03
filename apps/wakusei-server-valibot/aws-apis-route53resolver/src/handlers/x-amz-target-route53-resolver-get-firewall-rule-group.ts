import { os } from '@orpc/server'
import {
  GetFirewallRuleGroupRequestSchema,
  GetFirewallRuleGroupResponseSchema,
} from '../components'

export const postXAmzTargetRoute53ResolverGetFirewallRuleGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.GetFirewallRuleGroup',
    description: 'Retrieves the specified firewall rule group. ',
    successDescription: 'Success',
  })
  .input(GetFirewallRuleGroupRequestSchema)
  .output(GetFirewallRuleGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
