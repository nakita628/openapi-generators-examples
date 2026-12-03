import { os } from '@orpc/server'
import {
  PutAppValidationConfigurationRequestSchema,
  PutAppValidationConfigurationResponseSchema,
} from '../components'

export const postXAmzTargetAWSServerMigrationServiceV20161024PutAppValidationConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppValidationConfiguration',
    description: 'Creates or updates a validation configuration for the specified application.',
    successDescription: 'Success',
  })
  .input(PutAppValidationConfigurationRequestSchema)
  .output(PutAppValidationConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
