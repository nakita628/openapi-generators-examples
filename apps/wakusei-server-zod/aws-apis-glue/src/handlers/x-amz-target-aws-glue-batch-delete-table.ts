import { os } from '@orpc/server'
import { BatchDeleteTableRequestSchema, BatchDeleteTableResponseSchema } from '../components'

export const postXAmzTargetAWSGlueBatchDeleteTable = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.BatchDeleteTable',
    description:
      '<p>Deletes multiple tables at once.</p> <note> <p>After completing this operation, you no longer have access to the table versions and partitions that belong to the deleted table. Glue deletes these "orphaned" resources asynchronously in a timely manner, at the discretion of the service.</p> <p>To ensure the immediate deletion of all related resources, before calling <code>BatchDeleteTable</code>, use <code>DeleteTableVersion</code> or <code>BatchDeleteTableVersion</code>, and <code>DeletePartition</code> or <code>BatchDeletePartition</code>, to delete any resources that belong to the table.</p> </note>',
    successDescription: 'Success',
  })
  .input(BatchDeleteTableRequestSchema)
  .output(BatchDeleteTableResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
