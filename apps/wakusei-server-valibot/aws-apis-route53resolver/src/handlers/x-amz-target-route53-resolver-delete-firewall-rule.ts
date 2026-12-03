import { os } from '@orpc/server'
import { DeleteFirewallRuleRequestSchema, DeleteFirewallRuleResponseSchema } from '../components'

export const postXAmzTargetRoute53ResolverDeleteFirewallRule = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.DeleteFirewallRule',
    description: 'Deletes the specified firewall rule.',
    successDescription: 'Success',
  })
  .input(DeleteFirewallRuleRequestSchema)
  .output(DeleteFirewallRuleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
