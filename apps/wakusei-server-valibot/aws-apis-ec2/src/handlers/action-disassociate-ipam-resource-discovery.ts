import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDisassociateIpamResourceDiscovery = os
  .route({
    method: 'GET',
    path: '/#Action=DisassociateIpamResourceDiscovery',
    description:
      'Disassociates a resource discovery from an Amazon VPC IPAM. A resource discovery is an IPAM component that enables IPAM to manage and monitor resources that belong to the owning account.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      IpamResourceDiscoveryAssociationId: v.string(),
      Action: v.literal('DisassociateIpamResourceDiscovery'),
      Version: v.literal('2016-11-15'),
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
    v.object({
      Action: v.literal('DisassociateIpamResourceDiscovery'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
