import { os } from '@orpc/server'
import { StopReplicationTaskMessageSchema, StopReplicationTaskResponseSchema } from '../components'

export const postXAmzTargetAmazonDMSv20160101StopReplicationTask = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.StopReplicationTask',
    description: 'Stops the replication task.',
    successDescription: 'Success',
  })
  .input(StopReplicationTaskMessageSchema)
  .output(StopReplicationTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
