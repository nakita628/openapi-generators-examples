import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDescribeReservedCacheNodesOfferings = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeReservedCacheNodesOfferings',
    description: 'Lists available reserved cache node offerings.',
    successDescription: 'Success',
  })
  .input(
    type({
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
      Action: type("'DescribeReservedCacheNodesOfferings'"),
      Version: type("'2015-02-02'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeReservedCacheNodesOfferings = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeReservedCacheNodesOfferings',
    description: 'Lists available reserved cache node offerings.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxRecords?': type('string'),
      'Marker?': type('string'),
      Action: type("'DescribeReservedCacheNodesOfferings'"),
      Version: type("'2015-02-02'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
