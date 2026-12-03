import { os } from '@orpc/server'
import { ImportMigrationTaskRequestSchema, ImportMigrationTaskResultSchema } from '../components'

export const postXAmzTargetAWSMigrationHubImportMigrationTask = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSMigrationHub.ImportMigrationTask',
    description:
      '<p>Registers a new migration task which represents a server, database, etc., being migrated to AWS by a migration tool.</p> <p>This API is a prerequisite to calling the <code>NotifyMigrationTaskState</code> API as the migration tool must first register the migration task with Migration Hub.</p>',
    successDescription: 'Success',
  })
  .input(ImportMigrationTaskRequestSchema)
  .output(ImportMigrationTaskResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
