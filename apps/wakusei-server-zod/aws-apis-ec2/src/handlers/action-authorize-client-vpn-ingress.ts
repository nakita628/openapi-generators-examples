import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionAuthorizeClientVpnIngress = os
  .route({
    method: 'GET',
    path: '/#Action=AuthorizeClientVpnIngress',
    description:
      'Adds an ingress authorization rule to a Client VPN endpoint. Ingress authorization rules act as firewall rules that grant access to networks. You must configure ingress authorization rules to enable clients to access resources in Amazon Web Services or on-premises networks.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ClientVpnEndpointId: z.string(),
      TargetNetworkCidr: z.string(),
      AccessGroupId: z.string().exactOptional(),
      AuthorizeAllGroups: z.stringbool().exactOptional(),
      Description: z.string().exactOptional(),
      ClientToken: z.string().exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('AuthorizeClientVpnIngress'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionAuthorizeClientVpnIngress = os
  .route({
    method: 'POST',
    path: '/#Action=AuthorizeClientVpnIngress',
    description:
      'Adds an ingress authorization rule to a Client VPN endpoint. Ingress authorization rules act as firewall rules that grant access to networks. You must configure ingress authorization rules to enable clients to access resources in Amazon Web Services or on-premises networks.',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('AuthorizeClientVpnIngress'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
