import { os } from '@orpc/server'
import {
  UpdateFirewallDeleteProtectionRequestSchema,
  UpdateFirewallDeleteProtectionResponseSchema,
} from '../components'

export const postXAmzTargetNetworkFirewall20201112UpdateFirewallDeleteProtection = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallDeleteProtection',
    description:
      "Modifies the flag, <code>DeleteProtection</code>, which indicates whether it is possible to delete the firewall. If the flag is set to <code>TRUE</code>, the firewall is protected against deletion. This setting helps protect against accidentally deleting a firewall that's in use. ",
    successDescription: 'Success',
  })
  .input(UpdateFirewallDeleteProtectionRequestSchema)
  .output(UpdateFirewallDeleteProtectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
