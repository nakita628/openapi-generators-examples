import { os } from '@orpc/server'
import { AssociateSubnetsRequestSchema, AssociateSubnetsResponseSchema } from '../components'

export const postXAmzTargetNetworkFirewall20201112AssociateSubnets = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=NetworkFirewall_20201112.AssociateSubnets',
    description:
      "<p>Associates the specified subnets in the Amazon VPC to the firewall. You can specify one subnet for each of the Availability Zones that the VPC spans. </p> <p>This request creates an Network Firewall firewall endpoint in each of the subnets. To enable the firewall's protections, you must also modify the VPC's route tables for each subnet's Availability Zone, to redirect the traffic that's coming into and going out of the zone through the firewall endpoint. </p>",
    successDescription: 'Success',
  })
  .input(AssociateSubnetsRequestSchema)
  .output(AssociateSubnetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
