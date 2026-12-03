import { os } from '@orpc/server'
import {
  DescribeApplicationStateRequestSchema,
  DescribeApplicationStateResultSchema,
} from '../components'

export const postXAmzTargetAWSMigrationHubDescribeApplicationState = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSMigrationHub.DescribeApplicationState',
    description: 'Gets the migration status of an application.',
    successDescription: 'Success',
  })
  .input(DescribeApplicationStateRequestSchema)
  .output(DescribeApplicationStateResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
