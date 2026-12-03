import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      DryRun: z.stringbool().exactOptional(),
      IpamResourceDiscoveryId: z.string(),
      Description: z.string().exactOptional(),
      AddOperatingRegion: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(AddIpamOperatingRegionSchema).min(0).max(50),
        )
        .exactOptional(),
      RemoveOperatingRegion: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(RemoveIpamOperatingRegionSchema).min(0).max(50),
        )
        .exactOptional(),
      Action: z.literal('ModifyIpamResourceDiscovery'),
      Version: z.literal('2016-11-15'),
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
  .input(
    z.object({
      Action: z.literal('ModifyIpamResourceDiscovery'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
