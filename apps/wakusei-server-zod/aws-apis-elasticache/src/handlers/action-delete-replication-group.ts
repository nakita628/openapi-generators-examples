import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteReplicationGroup = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteReplicationGroup',
    description:
      '<p>Deletes an existing replication group. By default, this operation deletes the entire replication group, including the primary/primaries and all of the read replicas. If the replication group has only one primary, you can optionally delete only the read replicas, while retaining the primary by setting <code>RetainPrimaryCluster=true</code>.</p> <p>When you receive a successful response from this operation, Amazon ElastiCache immediately begins deleting the selected resources; you cannot cancel or revert this operation.</p> <note> <p>This operation is valid for Redis only.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ReplicationGroupId: z.string(),
      RetainPrimaryCluster: z.stringbool().exactOptional(),
      FinalSnapshotIdentifier: z.string().exactOptional(),
      Action: z.literal('DeleteReplicationGroup'),
      Version: z.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteReplicationGroup = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteReplicationGroup',
    description:
      '<p>Deletes an existing replication group. By default, this operation deletes the entire replication group, including the primary/primaries and all of the read replicas. If the replication group has only one primary, you can optionally delete only the read replicas, while retaining the primary by setting <code>RetainPrimaryCluster=true</code>.</p> <p>When you receive a successful response from this operation, Amazon ElastiCache immediately begins deleting the selected resources; you cannot cancel or revert this operation.</p> <note> <p>This operation is valid for Redis only.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('DeleteReplicationGroup'), Version: z.literal('2015-02-02') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
