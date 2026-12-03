import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteIpamResourceDiscovery = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteIpamResourceDiscovery',
    description:
      'Deletes an IPAM resource discovery. A resource discovery is an IPAM component that enables IPAM to manage and monitor resources that belong to the owning account.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      IpamResourceDiscoveryId: z.string(),
      Action: z.literal('DeleteIpamResourceDiscovery'),
      Version: z.literal('2016-11-15'),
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
  .input(
    z.object({
      Action: z.literal('DeleteIpamResourceDiscovery'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
