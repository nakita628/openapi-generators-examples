import { os } from '@orpc/server'
import {
  UpdateFirewallDescriptionRequestSchema,
  UpdateFirewallDescriptionResponseSchema,
} from '../components'

export const postXAmzTargetNetworkFirewall20201112UpdateFirewallDescription = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallDescription',
    description:
      "Modifies the description for the specified firewall. Use the description to help you identify the firewall when you're working with it. ",
    successDescription: 'Success',
  })
  .input(UpdateFirewallDescriptionRequestSchema)
  .output(UpdateFirewallDescriptionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
