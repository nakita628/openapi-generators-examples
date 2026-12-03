import { os } from '@orpc/server'
import { CreateFirewallRuleRequestSchema, CreateFirewallRuleResponseSchema } from '../components'

export const postXAmzTargetRoute53ResolverCreateFirewallRule = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.CreateFirewallRule',
    description:
      'Creates a single DNS Firewall rule in the specified rule group, using the specified domain list.',
    successDescription: 'Success',
  })
  .input(CreateFirewallRuleRequestSchema)
  .output(CreateFirewallRuleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
