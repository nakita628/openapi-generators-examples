import { os } from '@orpc/server'
import {
  UpdateFirewallPolicyRequestSchema,
  UpdateFirewallPolicyResponseSchema,
} from '../components'

export const postXAmzTargetNetworkFirewall20201112UpdateFirewallPolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallPolicy',
    description: 'Updates the properties of the specified firewall policy.',
    successDescription: 'Success',
  })
  .input(UpdateFirewallPolicyRequestSchema)
  .output(UpdateFirewallPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
