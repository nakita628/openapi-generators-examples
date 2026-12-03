import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDescribeReservedCacheNodesOfferings = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeReservedCacheNodesOfferings',
    description: 'Lists available reserved cache node offerings.',
    successDescription: 'Success',
  })
  .input(
    v.object({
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
      Action: v.literal('DescribeReservedCacheNodesOfferings'),
      Version: v.literal('2015-02-02'),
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
    v.object({
      MaxRecords: v.optional(v.string()),
      Marker: v.optional(v.string()),
      Action: v.literal('DescribeReservedCacheNodesOfferings'),
      Version: v.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
