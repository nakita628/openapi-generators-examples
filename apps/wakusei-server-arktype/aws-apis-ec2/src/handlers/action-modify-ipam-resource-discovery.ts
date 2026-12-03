import { os } from '@orpc/server'
import { type } from 'arktype'
import { AddIpamOperatingRegionSchema, RemoveIpamOperatingRegionSchema } from '../components'

export const getActionModifyIpamResourceDiscovery = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyIpamResourceDiscovery',
    description:
      'Modifies a resource discovery. A resource discovery is an IPAM component that enables IPAM to manage and monitor resources that belong to the owning account.',
    successDescription: 'Success',
  })
  .input(
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      IpamResourceDiscoveryId: type('string'),
      'Description?': type('string'),
      'AddOperatingRegion?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(AddIpamOperatingRegionSchema).array()).and(type('0 <= unknown[] <= 50')),
      ),
      'RemoveOperatingRegion?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(RemoveIpamOperatingRegionSchema).array()).and(type('0 <= unknown[] <= 50')),
      ),
      Action: type("'ModifyIpamResourceDiscovery'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyIpamResourceDiscovery = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyIpamResourceDiscovery',
    description:
      'Modifies a resource discovery. A resource discovery is an IPAM component that enables IPAM to manage and monitor resources that belong to the owning account.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ModifyIpamResourceDiscovery'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
