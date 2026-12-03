import { os } from '@orpc/server'
import {
  DescribeMigrationTaskRequestSchema,
  DescribeMigrationTaskResultSchema,
} from '../components'

export const postXAmzTargetAWSMigrationHubDescribeMigrationTask = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSMigrationHub.DescribeMigrationTask',
    description: 'Retrieves a list of all attributes associated with a specific migration task.',
    successDescription: 'Success',
  })
  .input(DescribeMigrationTaskRequestSchema)
  .output(DescribeMigrationTaskResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
