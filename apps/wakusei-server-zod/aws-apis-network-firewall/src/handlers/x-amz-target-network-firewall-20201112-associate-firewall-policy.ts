import { os } from '@orpc/server'
import {
  AssociateFirewallPolicyRequestSchema,
  AssociateFirewallPolicyResponseSchema,
} from '../components'

export const postXAmzTargetNetworkFirewall20201112AssociateFirewallPolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=NetworkFirewall_20201112.AssociateFirewallPolicy',
    description:
      '<p>Associates a <a>FirewallPolicy</a> to a <a>Firewall</a>. </p> <p>A firewall policy defines how to monitor and manage your VPC network traffic, using a collection of inspection rule groups and other settings. Each firewall requires one firewall policy association, and you can use the same firewall policy for multiple firewalls. </p>',
    successDescription: 'Success',
  })
  .input(AssociateFirewallPolicyRequestSchema)
  .output(AssociateFirewallPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
