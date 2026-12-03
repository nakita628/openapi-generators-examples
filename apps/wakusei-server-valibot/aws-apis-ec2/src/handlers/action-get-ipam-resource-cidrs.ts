import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Filter: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([FilterSchema, v.any()])),
        ),
      ),
      MaxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 5, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(5),
          v.maxValue(1000),
        ),
      ),
      NextToken: v.optional(v.string()),
      IpamScopeId: v.string(),
      IpamPoolId: v.optional(v.string()),
      ResourceId: v.optional(v.string()),
      ResourceType: v.optional(
        v.picklist(['vpc', 'subnet', 'eip', 'public-ipv4-pool', 'ipv6-pool']),
      ),
      ResourceTag: v.optional(
        v.pipe(
          v.partial(
            v.object({
              Key: v.intersect([
                StringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The key of a tag assigned to the resource. Use this filter to find all resources assigned a tag with a specific key, regardless of the tag value.',
                  ),
                ),
              ]),
              Value: v.intersect([
                StringSchema,
                v.pipe(v.any(), v.description('The value for the tag.')),
              ]),
            }),
          ),
          v.description('A tag on an IPAM resource.'),
        ),
      ),
      ResourceOwner: v.optional(v.string()),
      Action: v.literal('GetIpamResourceCidrs'),
      Version: v.literal('2016-11-15'),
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Action: v.literal('GetIpamResourceCidrs'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
