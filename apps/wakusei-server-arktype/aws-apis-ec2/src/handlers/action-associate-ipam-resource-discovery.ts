import { os } from '@orpc/server'
import { type } from 'arktype'
import { TagSpecificationSchema } from '../components'

export const getActionAssociateIpamResourceDiscovery = os
  .route({
    method: 'GET',
    path: '/#Action=AssociateIpamResourceDiscovery',
    description:
      'Associates an IPAM resource discovery with an Amazon VPC IPAM. A resource discovery is an IPAM component that enables IPAM to manage and monitor resources that belong to the owning account.',
    successDescription: 'Success',
  })
  .input(
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      IpamId: type('string'),
      IpamResourceDiscoveryId: type('string'),
      'TagSpecification?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSpecificationSchema).and('unknown')).array(),
      ),
      'ClientToken?': type('string'),
      Action: type("'AssociateIpamResourceDiscovery'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionAssociateIpamResourceDiscovery = os
  .route({
    method: 'POST',
    path: '/#Action=AssociateIpamResourceDiscovery',
    description:
      'Associates an IPAM resource discovery with an Amazon VPC IPAM. A resource discovery is an IPAM component that enables IPAM to manage and monitor resources that belong to the owning account.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'AssociateIpamResourceDiscovery'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
