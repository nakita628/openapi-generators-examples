import { os } from '@orpc/server'
import {
  GetAppLaunchConfigurationRequestSchema,
  GetAppLaunchConfigurationResponseSchema,
} from '../components'

export const postXAmzTargetAWSServerMigrationServiceV20161024GetAppLaunchConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppLaunchConfiguration',
    description:
      'Retrieves the application launch configuration associated with the specified application.',
    successDescription: 'Success',
  })
  .input(GetAppLaunchConfigurationRequestSchema)
  .output(GetAppLaunchConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
