import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDescribeSnapshots = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeSnapshots',
    description:
      '<p>Returns information about cluster or replication group snapshots. By default, <code>DescribeSnapshots</code> lists all of your snapshots; it can optionally describe a single snapshot, or just the snapshots associated with a particular cache cluster.</p> <note> <p>This operation is valid for Redis only.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    type({
      'ReplicationGroupId?': type('string'),
      'CacheClusterId?': type('string'),
      'SnapshotName?': type('string'),
      'SnapshotSource?': type('string'),
      'Marker?': type('string'),
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ShowNodeGroupConfig?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'DescribeSnapshots'"),
      Version: type("'2015-02-02'"),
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
    type({
      'MaxRecords?': type('string'),
      'Marker?': type('string'),
      Action: type("'DescribeSnapshots'"),
      Version: type("'2015-02-02'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
