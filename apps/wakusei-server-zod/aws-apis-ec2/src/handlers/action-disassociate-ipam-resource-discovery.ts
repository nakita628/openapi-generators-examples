import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDisassociateIpamResourceDiscovery = os
  .route({
    method: 'GET',
    path: '/#Action=DisassociateIpamResourceDiscovery',
    description:
      'Disassociates a resource discovery from an Amazon VPC IPAM. A resource discovery is an IPAM component that enables IPAM to manage and monitor resources that belong to the owning account.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      IpamResourceDiscoveryAssociationId: z.string(),
      Action: z.literal('DisassociateIpamResourceDiscovery'),
      Version: z.literal('2016-11-15'),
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
    z.object({
      Action: z.literal('DisassociateIpamResourceDiscovery'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
