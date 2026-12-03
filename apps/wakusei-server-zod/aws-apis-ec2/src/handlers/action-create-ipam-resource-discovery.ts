import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      DryRun: z.stringbool().exactOptional(),
      Description: z.string().exactOptional(),
      OperatingRegion: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(AddIpamOperatingRegionSchema).min(0).max(50),
        )
        .exactOptional(),
      TagSpecification: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TagSpecificationSchema, z.any())),
        )
        .exactOptional(),
      ClientToken: z.string().exactOptional(),
      Action: z.literal('CreateIpamResourceDiscovery'),
      Version: z.literal('2016-11-15'),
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
  .input(
    z.object({
      Action: z.literal('CreateIpamResourceDiscovery'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
