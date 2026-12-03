import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteVpnGateway = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteVpnGateway',
    description:
      "Deletes the specified virtual private gateway. You must first detach the virtual private gateway from the VPC. Note that you don't need to delete the virtual private gateway if you plan to delete and recreate the VPN connection between your VPC and your network.",
    successDescription: 'Success',
  })
  .input(
    v.object({
      VpnGatewayId: v.string(),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('DeleteVpnGateway'),
      Version: v.literal('2016-11-15'),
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
  .input(v.object({ Action: v.literal('DeleteVpnGateway'), Version: v.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
