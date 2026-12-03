import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'Filter?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(FilterSchema).and('unknown')).array(),
      ),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 5 & number.integer <= 1000'),
      'NextToken?': type('string'),
      IpamScopeId: type('string'),
      'IpamPoolId?': type('string'),
      'ResourceId?': type('string'),
      'ResourceType?': type("'vpc' | 'subnet' | 'eip' | 'public-ipv4-pool' | 'ipv6-pool'"),
      'ResourceTag?': type({
        'Key?': type(StringSchema).and(
          type('unknown').describe(
            'The key of a tag assigned to the resource. Use this filter to find all resources assigned a tag with a specific key, regardless of the tag value.',
          ),
        ),
        'Value?': type(StringSchema).and(type('unknown').describe('The value for the tag.')),
      }).describe('A tag on an IPAM resource.'),
      'ResourceOwner?': type('string'),
      Action: type("'GetIpamResourceCidrs'"),
      Version: type("'2016-11-15'"),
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      Action: type("'GetIpamResourceCidrs'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
