import { os } from '@orpc/server'
import {
  ModifyReplicationTaskMessageSchema,
  ModifyReplicationTaskResponseSchema,
} from '../components'

export const postXAmzTargetAmazonDMSv20160101ModifyReplicationTask = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationTask',
    description:
      '<p>Modifies the specified replication task.</p> <p>You can\'t modify the task endpoints. The task must be stopped before you can modify it. </p> <p>For more information about DMS tasks, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Tasks.html">Working with Migration Tasks</a> in the <i>Database Migration Service User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(ModifyReplicationTaskMessageSchema)
  .output(ModifyReplicationTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
