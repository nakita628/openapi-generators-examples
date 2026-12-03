import { os } from '@orpc/server'
import {
  NotifyApplicationStateRequestSchema,
  NotifyApplicationStateResultSchema,
} from '../components'

export const postXAmzTargetAWSMigrationHubNotifyApplicationState = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSMigrationHub.NotifyApplicationState',
    description:
      'Sets the migration state of an application. For a given application identified by the value passed to <code>ApplicationId</code>, its status is set or updated by passing one of three values to <code>Status</code>: <code>NOT_STARTED | IN_PROGRESS | COMPLETED</code>.',
    successDescription: 'Success',
  })
  .input(NotifyApplicationStateRequestSchema)
  .output(NotifyApplicationStateResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
