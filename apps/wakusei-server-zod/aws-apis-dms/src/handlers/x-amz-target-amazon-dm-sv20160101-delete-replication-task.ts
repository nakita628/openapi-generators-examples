import { os } from '@orpc/server'
import {
  DeleteReplicationTaskMessageSchema,
  DeleteReplicationTaskResponseSchema,
} from '../components'

export const postXAmzTargetAmazonDMSv20160101DeleteReplicationTask = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTask',
    description: 'Deletes the specified replication task.',
    successDescription: 'Success',
  })
  .input(DeleteReplicationTaskMessageSchema)
  .output(DeleteReplicationTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
