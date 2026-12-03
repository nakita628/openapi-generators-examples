import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionAssociateClientVpnTargetNetwork = os
  .route({
    method: 'GET',
    path: '/#Action=AssociateClientVpnTargetNetwork',
    description:
      "<p>Associates a target network with a Client VPN endpoint. A target network is a subnet in a VPC. You can associate multiple subnets from the same VPC with a Client VPN endpoint. You can associate only one subnet in each Availability Zone. We recommend that you associate at least two subnets to provide Availability Zone redundancy.</p> <p>If you specified a VPC when you created the Client VPN endpoint or if you have previous subnet associations, the specified subnet must be in the same VPC. To specify a subnet that's in a different VPC, you must first modify the Client VPN endpoint (<a>ModifyClientVpnEndpoint</a>) and change the VPC that's associated with it.</p>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      ClientVpnEndpointId: z.string(),
      SubnetId: z.string(),
      ClientToken: z.string().exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('AssociateClientVpnTargetNetwork'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionAssociateClientVpnTargetNetwork = os
  .route({
    method: 'POST',
    path: '/#Action=AssociateClientVpnTargetNetwork',
    description:
      "<p>Associates a target network with a Client VPN endpoint. A target network is a subnet in a VPC. You can associate multiple subnets from the same VPC with a Client VPN endpoint. You can associate only one subnet in each Availability Zone. We recommend that you associate at least two subnets to provide Availability Zone redundancy.</p> <p>If you specified a VPC when you created the Client VPN endpoint or if you have previous subnet associations, the specified subnet must be in the same VPC. To specify a subnet that's in a different VPC, you must first modify the Client VPN endpoint (<a>ModifyClientVpnEndpoint</a>) and change the VPC that's associated with it.</p>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('AssociateClientVpnTargetNetwork'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
