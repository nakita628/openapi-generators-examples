import { os } from '@orpc/server'
import {
  CreateProgressUpdateStreamRequestSchema,
  CreateProgressUpdateStreamResultSchema,
} from '../components'

export const postXAmzTargetAWSMigrationHubCreateProgressUpdateStream = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSMigrationHub.CreateProgressUpdateStream',
    description:
      'Creates a progress update stream which is an AWS resource used for access control as well as a namespace for migration task names that is implicitly linked to your AWS account. It must uniquely identify the migration tool as it is used for all updates made by the tool; however, it does not need to be unique for each AWS account because it is scoped to the AWS account.',
    successDescription: 'Success',
  })
  .input(CreateProgressUpdateStreamRequestSchema)
  .output(CreateProgressUpdateStreamResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
