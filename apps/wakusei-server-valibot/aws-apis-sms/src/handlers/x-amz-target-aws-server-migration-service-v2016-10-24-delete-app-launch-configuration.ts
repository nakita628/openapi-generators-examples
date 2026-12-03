import { os } from '@orpc/server'
import {
  DeleteAppLaunchConfigurationRequestSchema,
  DeleteAppLaunchConfigurationResponseSchema,
} from '../components'

export const postXAmzTargetAWSServerMigrationServiceV20161024DeleteAppLaunchConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppLaunchConfiguration',
    description: 'Deletes the launch configuration for the specified application.',
    successDescription: 'Success',
  })
  .input(DeleteAppLaunchConfigurationRequestSchema)
  .output(DeleteAppLaunchConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
