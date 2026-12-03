import { os } from '@orpc/server'
import {
  DeleteAppValidationConfigurationRequestSchema,
  DeleteAppValidationConfigurationResponseSchema,
} from '../components'

export const postXAmzTargetAWSServerMigrationServiceV20161024DeleteAppValidationConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppValidationConfiguration',
    description: 'Deletes the validation configuration for the specified application.',
    successDescription: 'Success',
  })
  .input(DeleteAppValidationConfigurationRequestSchema)
  .output(DeleteAppValidationConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
