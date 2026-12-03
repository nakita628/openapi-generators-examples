import { os } from '@orpc/server'
import { DeleteFirewallRequestSchema, DeleteFirewallResponseSchema } from '../components'

export const postXAmzTargetNetworkFirewall20201112DeleteFirewall = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=NetworkFirewall_20201112.DeleteFirewall',
    description:
      "<p>Deletes the specified <a>Firewall</a> and its <a>FirewallStatus</a>. This operation requires the firewall's <code>DeleteProtection</code> flag to be <code>FALSE</code>. You can't revert this operation. </p> <p>You can check whether a firewall is in use by reviewing the route tables for the Availability Zones where you have firewall subnet mappings. Retrieve the subnet mappings by calling <a>DescribeFirewall</a>. You define and update the route tables through Amazon VPC. As needed, update the route tables for the zones to remove the firewall endpoints. When the route tables no longer use the firewall endpoints, you can remove the firewall safely.</p> <p>To delete a firewall, remove the delete protection if you need to using <a>UpdateFirewallDeleteProtection</a>, then delete the firewall by calling <a>DeleteFirewall</a>. </p>",
    successDescription: 'Success',
  })
  .input(DeleteFirewallRequestSchema)
  .output(DeleteFirewallResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
