import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDescribeReservedCacheNodesOfferings = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeReservedCacheNodesOfferings',
    description: 'Lists available reserved cache node offerings.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ReservedCacheNodesOfferingId: z.string().exactOptional(),
      CacheNodeType: z.string().exactOptional(),
      Duration: z.string().exactOptional(),
      ProductDescription: z.string().exactOptional(),
      OfferingType: z.string().exactOptional(),
      MaxRecords: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      Marker: z.string().exactOptional(),
      Action: z.literal('DescribeReservedCacheNodesOfferings'),
      Version: z.literal('2015-02-02'),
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
    z.object({
      MaxRecords: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
      Action: z.literal('DescribeReservedCacheNodesOfferings'),
      Version: z.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
