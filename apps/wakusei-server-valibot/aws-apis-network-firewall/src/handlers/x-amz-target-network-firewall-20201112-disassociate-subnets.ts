import { os } from '@orpc/server'
import { DisassociateSubnetsRequestSchema, DisassociateSubnetsResponseSchema } from '../components'

export const postXAmzTargetNetworkFirewall20201112DisassociateSubnets = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=NetworkFirewall_20201112.DisassociateSubnets',
    description:
      'Removes the specified subnet associations from the firewall. This removes the firewall endpoints from the subnets and removes any network filtering protections that the endpoints were providing. ',
    successDescription: 'Success',
  })
  .input(DisassociateSubnetsRequestSchema)
  .output(DisassociateSubnetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
