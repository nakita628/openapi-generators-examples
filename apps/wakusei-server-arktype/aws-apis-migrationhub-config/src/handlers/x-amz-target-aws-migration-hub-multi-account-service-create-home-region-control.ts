import { os } from '@orpc/server'
import {
  CreateHomeRegionControlRequestSchema,
  CreateHomeRegionControlResultSchema,
} from '../components'

export const postXAmzTargetAWSMigrationHubMultiAccountServiceCreateHomeRegionControl = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSMigrationHubMultiAccountService.CreateHomeRegionControl',
    description: 'This API sets up the home region for the calling account only.',
    successDescription: 'Success',
  })
  .input(CreateHomeRegionControlRequestSchema)
  .output(CreateHomeRegionControlResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
