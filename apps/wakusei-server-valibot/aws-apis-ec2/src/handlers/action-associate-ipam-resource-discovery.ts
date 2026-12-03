import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      IpamId: v.string(),
      IpamResourceDiscoveryId: v.string(),
      TagSpecification: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([TagSpecificationSchema, v.any()])),
        ),
      ),
      ClientToken: v.optional(v.string()),
      Action: v.literal('AssociateIpamResourceDiscovery'),
      Version: v.literal('2016-11-15'),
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
  .input(
    v.object({
      Action: v.literal('AssociateIpamResourceDiscovery'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
