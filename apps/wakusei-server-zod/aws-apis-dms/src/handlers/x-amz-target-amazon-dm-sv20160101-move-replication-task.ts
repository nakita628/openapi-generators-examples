import { os } from '@orpc/server'
import { MoveReplicationTaskMessageSchema, MoveReplicationTaskResponseSchema } from '../components'

export const postXAmzTargetAmazonDMSv20160101MoveReplicationTask = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.MoveReplicationTask',
    description:
      'Moves a replication task from its current replication instance to a different target replication instance using the specified parameters. The target replication instance must be created with the same or later DMS version as the current replication instance.',
    successDescription: 'Success',
  })
  .input(MoveReplicationTaskMessageSchema)
  .output(MoveReplicationTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
