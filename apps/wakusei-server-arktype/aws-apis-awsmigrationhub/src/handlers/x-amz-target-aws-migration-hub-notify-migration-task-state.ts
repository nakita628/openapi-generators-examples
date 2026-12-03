import { os } from '@orpc/server'
import {
  NotifyMigrationTaskStateRequestSchema,
  NotifyMigrationTaskStateResultSchema,
} from '../components'

export const postXAmzTargetAWSMigrationHubNotifyMigrationTaskState = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSMigrationHub.NotifyMigrationTaskState',
    description:
      '<p>Notifies Migration Hub of the current status, progress, or other detail regarding a migration task. This API has the following traits:</p> <ul> <li> <p>Migration tools will call the <code>NotifyMigrationTaskState</code> API to share the latest progress and status.</p> </li> <li> <p> <code>MigrationTaskName</code> is used for addressing updates to the correct target.</p> </li> <li> <p> <code>ProgressUpdateStream</code> is used for access control and to provide a namespace for each migration tool.</p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(NotifyMigrationTaskStateRequestSchema)
  .output(NotifyMigrationTaskStateResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
