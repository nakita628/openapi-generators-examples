import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionRevokeClientVpnIngress = os
  .route({
    method: 'GET',
    path: '/#Action=RevokeClientVpnIngress',
    description: 'Removes an ingress authorization rule from a Client VPN endpoint. ',
    successDescription: 'Success',
  })
  .input(
    type({
      ClientVpnEndpointId: type('string'),
      TargetNetworkCidr: type('string'),
      'AccessGroupId?': type('string'),
      'RevokeAllGroups?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'RevokeClientVpnIngress'"),
      Version: type("'2016-11-15'"),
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
  .input(type({ Action: type("'RevokeClientVpnIngress'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
