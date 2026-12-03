import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDescribeReservedCacheNodes = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeReservedCacheNodes',
    description:
      'Returns information about reserved cache nodes for this account, or about a specified reserved cache node.',
    successDescription: 'Success',
  })
  .input(
    type({
      'ReservedCacheNodeId?': type('string'),
      'ReservedCacheNodesOfferingId?': type('string'),
      'CacheNodeType?': type('string'),
      'Duration?': type('string'),
      'ProductDescription?': type('string'),
      'OfferingType?': type('string'),
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Marker?': type('string'),
      Action: type("'DescribeReservedCacheNodes'"),
      Version: type("'2015-02-02'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeReservedCacheNodes = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeReservedCacheNodes',
    description:
      'Returns information about reserved cache nodes for this account, or about a specified reserved cache node.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxRecords?': type('string'),
      'Marker?': type('string'),
      Action: type("'DescribeReservedCacheNodes'"),
      Version: type("'2015-02-02'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
