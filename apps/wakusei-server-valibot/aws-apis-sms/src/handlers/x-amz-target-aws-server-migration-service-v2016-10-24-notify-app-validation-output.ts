import { os } from '@orpc/server'
import {
  NotifyAppValidationOutputRequestSchema,
  NotifyAppValidationOutputResponseSchema,
} from '../components'

export const postXAmzTargetAWSServerMigrationServiceV20161024NotifyAppValidationOutput = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.NotifyAppValidationOutput',
    description:
      'Provides information to Server Migration Service about whether application validation is successful.',
    successDescription: 'Success',
  })
  .input(NotifyAppValidationOutputRequestSchema)
  .output(NotifyAppValidationOutputResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
