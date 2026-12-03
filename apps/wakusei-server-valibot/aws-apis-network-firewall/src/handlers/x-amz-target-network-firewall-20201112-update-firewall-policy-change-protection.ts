import { os } from '@orpc/server'
import {
  UpdateFirewallPolicyChangeProtectionRequestSchema,
  UpdateFirewallPolicyChangeProtectionResponseSchema,
} from '../components'

export const postXAmzTargetNetworkFirewall20201112UpdateFirewallPolicyChangeProtection = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallPolicyChangeProtection',
    description:
      "Modifies the flag, <code>ChangeProtection</code>, which indicates whether it is possible to change the firewall. If the flag is set to <code>TRUE</code>, the firewall is protected from changes. This setting helps protect against accidentally changing a firewall that's in use.",
    successDescription: 'Success',
  })
  .input(UpdateFirewallPolicyChangeProtectionRequestSchema)
  .output(UpdateFirewallPolicyChangeProtectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
