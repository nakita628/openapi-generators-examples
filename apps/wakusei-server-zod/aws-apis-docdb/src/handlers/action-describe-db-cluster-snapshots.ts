import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterSchema } from '../components'

export const getActionDescribeDBClusterSnapshots = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeDBClusterSnapshots',
    description:
      'Returns information about cluster snapshots. This API operation supports pagination.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DBClusterIdentifier: z.string().exactOptional(),
      DBClusterSnapshotIdentifier: z.string().exactOptional(),
      SnapshotType: z.string().exactOptional(),
      Filters: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(FilterSchema, z.any())),
        )
        .exactOptional(),
      MaxRecords: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      Marker: z.string().exactOptional(),
      IncludeShared: z.stringbool().exactOptional(),
      IncludePublic: z.stringbool().exactOptional(),
      Action: z.literal('DescribeDBClusterSnapshots'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeDBClusterSnapshots = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeDBClusterSnapshots',
    description:
      'Returns information about cluster snapshots. This API operation supports pagination.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxRecords: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
      Action: z.literal('DescribeDBClusterSnapshots'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
