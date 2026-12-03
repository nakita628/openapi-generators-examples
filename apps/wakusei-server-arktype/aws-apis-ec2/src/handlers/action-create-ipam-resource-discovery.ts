import { os } from '@orpc/server'
import { type } from 'arktype'
import { AddIpamOperatingRegionSchema, TagSpecificationSchema } from '../components'

export const getActionCreateIpamResourceDiscovery = os
  .route({
    method: 'GET',
    path: '/#Action=CreateIpamResourceDiscovery',
    description:
      'Creates an IPAM resource discovery. A resource discovery is an IPAM component that enables IPAM to manage and monitor resources that belong to the owning account.',
    successDescription: 'Success',
  })
  .input(
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'Description?': type('string'),
      'OperatingRegion?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(AddIpamOperatingRegionSchema).array()).and(type('0 <= unknown[] <= 50')),
      ),
      'TagSpecification?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSpecificationSchema).and('unknown')).array(),
      ),
      'ClientToken?': type('string'),
      Action: type("'CreateIpamResourceDiscovery'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateIpamResourceDiscovery = os
  .route({
    method: 'POST',
    path: '/#Action=CreateIpamResourceDiscovery',
    description:
      'Creates an IPAM resource discovery. A resource discovery is an IPAM component that enables IPAM to manage and monitor resources that belong to the owning account.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'CreateIpamResourceDiscovery'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
