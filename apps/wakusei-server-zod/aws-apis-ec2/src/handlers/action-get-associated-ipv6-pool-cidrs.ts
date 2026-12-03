import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionGetAssociatedIpv6PoolCidrs = os
  .route({
    method: 'GET',
    path: '/#Action=GetAssociatedIpv6PoolCidrs',
    description:
      'Gets information about the IPv6 CIDR block associations for a specified IPv6 address pool.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      PoolId: z.string(),
      NextToken: z.string().exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('GetAssociatedIpv6PoolCidrs'),
      Version: z.literal('2016-11-15'),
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('GetAssociatedIpv6PoolCidrs'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
