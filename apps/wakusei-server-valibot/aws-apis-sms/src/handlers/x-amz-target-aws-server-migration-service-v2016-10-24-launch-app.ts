import { os } from '@orpc/server'
import { LaunchAppRequestSchema, LaunchAppResponseSchema } from '../components'

export const postXAmzTargetAWSServerMigrationServiceV20161024LaunchApp = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.LaunchApp',
    description: 'Launches the specified application as a stack in CloudFormation.',
    successDescription: 'Success',
  })
  .input(LaunchAppRequestSchema)
  .output(LaunchAppResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
