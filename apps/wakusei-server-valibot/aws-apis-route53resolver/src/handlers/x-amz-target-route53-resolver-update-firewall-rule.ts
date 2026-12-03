import { os } from '@orpc/server'
import { UpdateFirewallRuleRequestSchema, UpdateFirewallRuleResponseSchema } from '../components'

export const postXAmzTargetRoute53ResolverUpdateFirewallRule = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.UpdateFirewallRule',
    description: 'Updates the specified firewall rule. ',
    successDescription: 'Success',
  })
  .input(UpdateFirewallRuleRequestSchema)
  .output(UpdateFirewallRuleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
