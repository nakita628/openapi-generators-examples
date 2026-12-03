import { os } from '@orpc/server'
import {
  GetAppValidationOutputRequestSchema,
  GetAppValidationOutputResponseSchema,
} from '../components'

export const postXAmzTargetAWSServerMigrationServiceV20161024GetAppValidationOutput = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppValidationOutput',
    description: 'Retrieves output from validating an application.',
    successDescription: 'Success',
  })
  .input(GetAppValidationOutputRequestSchema)
  .output(GetAppValidationOutputResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
