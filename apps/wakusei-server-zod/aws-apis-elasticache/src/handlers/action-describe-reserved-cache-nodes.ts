import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDescribeReservedCacheNodes = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeReservedCacheNodes',
    description:
      'Returns information about reserved cache nodes for this account, or about a specified reserved cache node.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ReservedCacheNodeId: z.string().exactOptional(),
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
      Action: z.literal('DescribeReservedCacheNodes'),
      Version: z.literal('2015-02-02'),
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
    z.object({
      MaxRecords: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
      Action: z.literal('DescribeReservedCacheNodes'),
      Version: z.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
