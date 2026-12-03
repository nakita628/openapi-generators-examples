import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDescribeReservedCacheNodes = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeReservedCacheNodes',
    description:
      'Returns information about reserved cache nodes for this account, or about a specified reserved cache node.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ReservedCacheNodeId: v.optional(v.string()),
      ReservedCacheNodesOfferingId: v.optional(v.string()),
      CacheNodeType: v.optional(v.string()),
      Duration: v.optional(v.string()),
      ProductDescription: v.optional(v.string()),
      OfferingType: v.optional(v.string()),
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
      Action: v.literal('DescribeReservedCacheNodes'),
      Version: v.literal('2015-02-02'),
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
    v.object({
      MaxRecords: v.optional(v.string()),
      Marker: v.optional(v.string()),
      Action: v.literal('DescribeReservedCacheNodes'),
      Version: v.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
