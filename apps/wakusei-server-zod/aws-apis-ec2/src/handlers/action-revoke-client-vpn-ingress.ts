import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionRevokeClientVpnIngress = os
  .route({
    method: 'GET',
    path: '/#Action=RevokeClientVpnIngress',
    description: 'Removes an ingress authorization rule from a Client VPN endpoint. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ClientVpnEndpointId: z.string(),
      TargetNetworkCidr: z.string(),
      AccessGroupId: z.string().exactOptional(),
      RevokeAllGroups: z.stringbool().exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('RevokeClientVpnIngress'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionRevokeClientVpnIngress = os
  .route({
    method: 'POST',
    path: '/#Action=RevokeClientVpnIngress',
    description: 'Removes an ingress authorization rule from a Client VPN endpoint. ',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('RevokeClientVpnIngress'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
