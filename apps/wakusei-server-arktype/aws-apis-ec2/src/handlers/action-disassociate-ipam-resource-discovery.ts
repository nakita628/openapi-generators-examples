import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDisassociateIpamResourceDiscovery = os
  .route({
    method: 'GET',
    path: '/#Action=DisassociateIpamResourceDiscovery',
    description:
      'Disassociates a resource discovery from an Amazon VPC IPAM. A resource discovery is an IPAM component that enables IPAM to manage and monitor resources that belong to the owning account.',
    successDescription: 'Success',
  })
  .input(
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      IpamResourceDiscoveryAssociationId: type('string'),
      Action: type("'DisassociateIpamResourceDiscovery'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDisassociateIpamResourceDiscovery = os
  .route({
    method: 'POST',
    path: '/#Action=DisassociateIpamResourceDiscovery',
    description:
      'Disassociates a resource discovery from an Amazon VPC IPAM. A resource discovery is an IPAM component that enables IPAM to manage and monitor resources that belong to the owning account.',
    successDescription: 'Success',
  })
  .input(
    type({ Action: type("'DisassociateIpamResourceDiscovery'"), Version: type("'2016-11-15'") }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
