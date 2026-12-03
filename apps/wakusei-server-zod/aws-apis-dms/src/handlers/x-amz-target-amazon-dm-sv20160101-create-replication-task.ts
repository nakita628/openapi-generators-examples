import { os } from '@orpc/server'
import {
  CreateReplicationTaskMessageSchema,
  CreateReplicationTaskResponseSchema,
} from '../components'

export const postXAmzTargetAmazonDMSv20160101CreateReplicationTask = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.CreateReplicationTask',
    description: 'Creates a replication task using the specified parameters.',
    successDescription: 'Success',
  })
  .input(CreateReplicationTaskMessageSchema)
  .output(CreateReplicationTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
