import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDescribeCacheParameterGroups = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeCacheParameterGroups',
    description:
      'Returns a list of cache parameter group descriptions. If a cache parameter group name is specified, the list contains only the descriptions for that group.',
    successDescription: 'Success',
  })
  .input(
    type({
      'CacheParameterGroupName?': type('string'),
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Marker?': type('string'),
      Action: type("'DescribeCacheParameterGroups'"),
      Version: type("'2015-02-02'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeCacheParameterGroups = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeCacheParameterGroups',
    description:
      'Returns a list of cache parameter group descriptions. If a cache parameter group name is specified, the list contains only the descriptions for that group.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxRecords?': type('string'),
      'Marker?': type('string'),
      Action: type("'DescribeCacheParameterGroups'"),
      Version: type("'2015-02-02'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
