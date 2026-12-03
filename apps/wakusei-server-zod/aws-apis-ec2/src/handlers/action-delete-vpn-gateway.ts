import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteVpnGateway = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteVpnGateway',
    description:
      "Deletes the specified virtual private gateway. You must first detach the virtual private gateway from the VPC. Note that you don't need to delete the virtual private gateway if you plan to delete and recreate the VPN connection between your VPC and your network.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      VpnGatewayId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('DeleteVpnGateway'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteVpnGateway = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteVpnGateway',
    description:
      "Deletes the specified virtual private gateway. You must first detach the virtual private gateway from the VPC. Note that you don't need to delete the virtual private gateway if you plan to delete and recreate the VPN connection between your VPC and your network.",
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('DeleteVpnGateway'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
