import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Description: v.optional(v.string()),
      OperatingRegion: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(AddIpamOperatingRegionSchema),
          v.minLength(0),
          v.maxLength(50),
        ),
      ),
      TagSpecification: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([TagSpecificationSchema, v.any()])),
        ),
      ),
      ClientToken: v.optional(v.string()),
      Action: v.literal('CreateIpamResourceDiscovery'),
      Version: v.literal('2016-11-15'),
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
    v.object({
      Action: v.literal('CreateIpamResourceDiscovery'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
