import { os } from '@orpc/server'
import {
  StartReplicationTaskMessageSchema,
  StartReplicationTaskResponseSchema,
} from '../components'

export const postXAmzTargetAmazonDMSv20160101StartReplicationTask = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.StartReplicationTask',
    description:
      '<p>Starts the replication task.</p> <p>For more information about DMS tasks, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Tasks.html">Working with Migration Tasks </a> in the <i>Database Migration Service User Guide.</i> </p>',
    successDescription: 'Success',
  })
  .input(StartReplicationTaskMessageSchema)
  .output(StartReplicationTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
