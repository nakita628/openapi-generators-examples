import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionAuthorizeClientVpnIngress = os
  .route({
    method: 'GET',
    path: '/#Action=AuthorizeClientVpnIngress',
    description:
      'Adds an ingress authorization rule to a Client VPN endpoint. Ingress authorization rules act as firewall rules that grant access to networks. You must configure ingress authorization rules to enable clients to access resources in Amazon Web Services or on-premises networks.',
    successDescription: 'Success',
  })
  .input(
    type({
      ClientVpnEndpointId: type('string'),
      TargetNetworkCidr: type('string'),
      'AccessGroupId?': type('string'),
      'AuthorizeAllGroups?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'Description?': type('string'),
      'ClientToken?': type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'AuthorizeClientVpnIngress'"),
      Version: type("'2016-11-15'"),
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
  .input(type({ Action: type("'AuthorizeClientVpnIngress'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
