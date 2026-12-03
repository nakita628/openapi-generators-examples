import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDescribeCacheSecurityGroups = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeCacheSecurityGroups',
    description:
      'Returns a list of cache security group descriptions. If a cache security group name is specified, the list contains only the description of that group. This applicable only when you have ElastiCache in Classic setup ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      CacheSecurityGroupName: z.string().exactOptional(),
      MaxRecords: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      Marker: z.string().exactOptional(),
      Action: z.literal('DescribeCacheSecurityGroups'),
      Version: z.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeCacheSecurityGroups = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeCacheSecurityGroups',
    description:
      'Returns a list of cache security group descriptions. If a cache security group name is specified, the list contains only the description of that group. This applicable only when you have ElastiCache in Classic setup ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxRecords: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
      Action: z.literal('DescribeCacheSecurityGroups'),
      Version: z.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
