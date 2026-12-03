import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDescribeSnapshots = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeSnapshots',
    description:
      '<p>Returns information about cluster or replication group snapshots. By default, <code>DescribeSnapshots</code> lists all of your snapshots; it can optionally describe a single snapshot, or just the snapshots associated with a particular cache cluster.</p> <note> <p>This operation is valid for Redis only.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ReplicationGroupId: z.string().exactOptional(),
      CacheClusterId: z.string().exactOptional(),
      SnapshotName: z.string().exactOptional(),
      SnapshotSource: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
      MaxRecords: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      ShowNodeGroupConfig: z.stringbool().exactOptional(),
      Action: z.literal('DescribeSnapshots'),
      Version: z.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeSnapshots = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeSnapshots',
    description:
      '<p>Returns information about cluster or replication group snapshots. By default, <code>DescribeSnapshots</code> lists all of your snapshots; it can optionally describe a single snapshot, or just the snapshots associated with a particular cache cluster.</p> <note> <p>This operation is valid for Redis only.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxRecords: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
      Action: z.literal('DescribeSnapshots'),
      Version: z.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
