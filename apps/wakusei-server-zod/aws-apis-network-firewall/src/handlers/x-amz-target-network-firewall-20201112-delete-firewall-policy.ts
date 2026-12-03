import { os } from '@orpc/server'
import {
  DeleteFirewallPolicyRequestSchema,
  DeleteFirewallPolicyResponseSchema,
} from '../components'

export const postXAmzTargetNetworkFirewall20201112DeleteFirewallPolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=NetworkFirewall_20201112.DeleteFirewallPolicy',
    description: 'Deletes the specified <a>FirewallPolicy</a>. ',
    successDescription: 'Success',
  })
  .input(DeleteFirewallPolicyRequestSchema)
  .output(DeleteFirewallPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
