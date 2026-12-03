import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDescribeCacheSecurityGroups = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeCacheSecurityGroups',
    description:
      'Returns a list of cache security group descriptions. If a cache security group name is specified, the list contains only the description of that group. This applicable only when you have ElastiCache in Classic setup ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      CacheSecurityGroupName: v.optional(v.string()),
      MaxRecords: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      Marker: v.optional(v.string()),
      Action: v.literal('DescribeCacheSecurityGroups'),
      Version: v.literal('2015-02-02'),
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
    v.object({
      MaxRecords: v.optional(v.string()),
      Marker: v.optional(v.string()),
      Action: v.literal('DescribeCacheSecurityGroups'),
      Version: v.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
