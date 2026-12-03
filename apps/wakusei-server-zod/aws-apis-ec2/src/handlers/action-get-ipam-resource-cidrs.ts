import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterSchema, StringSchema } from '../components'

export const getActionGetIpamResourceCidrs = os
  .route({
    method: 'GET',
    path: '/#Action=GetIpamResourceCidrs',
    description:
      'Returns resource CIDRs managed by IPAM in a given scope. If an IPAM is associated with more than one resource discovery, the resource CIDRs across all of the resource discoveries is returned. A resource discovery is an IPAM component that enables IPAM to manage and monitor resources that belong to the owning account.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      Filter: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(FilterSchema, z.any())),
        )
        .exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(5).max(1000),
        )
        .exactOptional(),
      NextToken: z.string().exactOptional(),
      IpamScopeId: z.string(),
      IpamPoolId: z.string().exactOptional(),
      ResourceId: z.string().exactOptional(),
      ResourceType: z
        .enum(['vpc', 'subnet', 'eip', 'public-ipv4-pool', 'ipv6-pool'])
        .exactOptional(),
      ResourceTag: z
        .object({
          Key: z
            .intersection(
              StringSchema,
              z
                .any()
                .meta({
                  description:
                    'The key of a tag assigned to the resource. Use this filter to find all resources assigned a tag with a specific key, regardless of the tag value.',
                }),
            )
            .exactOptional(),
          Value: z
            .intersection(StringSchema, z.any().meta({ description: 'The value for the tag.' }))
            .exactOptional(),
        })
        .meta({ description: 'A tag on an IPAM resource.' })
        .exactOptional(),
      ResourceOwner: z.string().exactOptional(),
      Action: z.literal('GetIpamResourceCidrs'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetIpamResourceCidrs = os
  .route({
    method: 'POST',
    path: '/#Action=GetIpamResourceCidrs',
    description:
      'Returns resource CIDRs managed by IPAM in a given scope. If an IPAM is associated with more than one resource discovery, the resource CIDRs across all of the resource discoveries is returned. A resource discovery is an IPAM component that enables IPAM to manage and monitor resources that belong to the owning account.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('GetIpamResourceCidrs'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
