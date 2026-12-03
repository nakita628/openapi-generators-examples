import { os } from '@orpc/server'
import {
  PutAppLaunchConfigurationRequestSchema,
  PutAppLaunchConfigurationResponseSchema,
} from '../components'

export const postXAmzTargetAWSServerMigrationServiceV20161024PutAppLaunchConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppLaunchConfiguration',
    description: 'Creates or updates the launch configuration for the specified application.',
    successDescription: 'Success',
  })
  .input(PutAppLaunchConfigurationRequestSchema)
  .output(PutAppLaunchConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
