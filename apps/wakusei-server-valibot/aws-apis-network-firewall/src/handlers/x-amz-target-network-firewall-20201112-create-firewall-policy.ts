import { os } from '@orpc/server'
import {
  CreateFirewallPolicyRequestSchema,
  CreateFirewallPolicyResponseSchema,
} from '../components'

export const postXAmzTargetNetworkFirewall20201112CreateFirewallPolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=NetworkFirewall_20201112.CreateFirewallPolicy',
    description:
      '<p>Creates the firewall policy for the firewall according to the specifications. </p> <p>An Network Firewall firewall policy defines the behavior of a firewall, in a collection of stateless and stateful rule groups and other settings. You can use one firewall policy for multiple firewalls. </p>',
    successDescription: 'Success',
  })
  .input(CreateFirewallPolicyRequestSchema)
  .output(CreateFirewallPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
