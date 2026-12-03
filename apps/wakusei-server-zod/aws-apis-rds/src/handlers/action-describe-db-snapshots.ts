import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterSchema } from '../components'

export const getActionDescribeDBSnapshots = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeDBSnapshots',
    description: 'Returns information about DB snapshots. This API action supports pagination.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DBInstanceIdentifier: z.string().exactOptional(),
      DBSnapshotIdentifier: z.string().exactOptional(),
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
      DbiResourceId: z.string().exactOptional(),
      Action: z.literal('DescribeDBSnapshots'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeDBSnapshots = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeDBSnapshots',
    description: 'Returns information about DB snapshots. This API action supports pagination.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxRecords: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
      Action: z.literal('DescribeDBSnapshots'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
