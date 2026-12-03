import { os } from '@orpc/server'
import {
  GetAppValidationConfigurationRequestSchema,
  GetAppValidationConfigurationResponseSchema,
} from '../components'

export const postXAmzTargetAWSServerMigrationServiceV20161024GetAppValidationConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppValidationConfiguration',
    description: 'Retrieves information about a configuration for validating an application.',
    successDescription: 'Success',
  })
  .input(GetAppValidationConfigurationRequestSchema)
  .output(GetAppValidationConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
