import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDescribeCacheSecurityGroups = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeCacheSecurityGroups',
    description:
      'Returns a list of cache security group descriptions. If a cache security group name is specified, the list contains only the description of that group. This applicable only when you have ElastiCache in Classic setup ',
    successDescription: 'Success',
  })
  .input(
    type({
      'CacheSecurityGroupName?': type('string'),
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Marker?': type('string'),
      Action: type("'DescribeCacheSecurityGroups'"),
      Version: type("'2015-02-02'"),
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
    type({
      'MaxRecords?': type('string'),
      'Marker?': type('string'),
      Action: type("'DescribeCacheSecurityGroups'"),
      Version: type("'2015-02-02'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
