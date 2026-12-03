import { os } from '@orpc/server'
import { DeleteDatabaseRequestSchema, DeleteDatabaseResponseSchema } from '../components'

export const postXAmzTargetAWSGlueDeleteDatabase = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.DeleteDatabase',
    description:
      '<p>Removes a specified database from a Data Catalog.</p> <note> <p>After completing this operation, you no longer have access to the tables (and all table versions and partitions that might belong to the tables) and the user-defined functions in the deleted database. Glue deletes these "orphaned" resources asynchronously in a timely manner, at the discretion of the service.</p> <p>To ensure the immediate deletion of all related resources, before calling <code>DeleteDatabase</code>, use <code>DeleteTableVersion</code> or <code>BatchDeleteTableVersion</code>, <code>DeletePartition</code> or <code>BatchDeletePartition</code>, <code>DeleteUserDefinedFunction</code>, and <code>DeleteTable</code> or <code>BatchDeleteTable</code>, to delete any resources that belong to the database.</p> </note>',
    successDescription: 'Success',
  })
  .input(DeleteDatabaseRequestSchema)
  .output(DeleteDatabaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
