import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteIpamResourceDiscovery = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteIpamResourceDiscovery',
    description:
      'Deletes an IPAM resource discovery. A resource discovery is an IPAM component that enables IPAM to manage and monitor resources that belong to the owning account.',
    successDescription: 'Success',
  })
  .input(
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      IpamResourceDiscoveryId: type('string'),
      Action: type("'DeleteIpamResourceDiscovery'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteIpamResourceDiscovery = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteIpamResourceDiscovery',
    description:
      'Deletes an IPAM resource discovery. A resource discovery is an IPAM component that enables IPAM to manage and monitor resources that belong to the owning account.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteIpamResourceDiscovery'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
