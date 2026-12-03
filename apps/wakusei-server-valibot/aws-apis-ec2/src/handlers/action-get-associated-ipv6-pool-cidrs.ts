import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionGetAssociatedIpv6PoolCidrs = os
  .route({
    method: 'GET',
    path: '/#Action=GetAssociatedIpv6PoolCidrs',
    description:
      'Gets information about the IPv6 CIDR block associations for a specified IPv6 address pool.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      PoolId: v.string(),
      NextToken: v.optional(v.string()),
      MaxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
      ),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('GetAssociatedIpv6PoolCidrs'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetAssociatedIpv6PoolCidrs = os
  .route({
    method: 'POST',
    path: '/#Action=GetAssociatedIpv6PoolCidrs',
    description:
      'Gets information about the IPv6 CIDR block associations for a specified IPv6 address pool.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Action: v.literal('GetAssociatedIpv6PoolCidrs'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
