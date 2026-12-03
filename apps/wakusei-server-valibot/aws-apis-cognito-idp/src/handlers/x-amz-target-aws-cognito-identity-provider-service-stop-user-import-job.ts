import { os } from '@orpc/server'
import { StopUserImportJobRequestSchema, StopUserImportJobResponseSchema } from '../components'

export const postXAmzTargetAWSCognitoIdentityProviderServiceStopUserImportJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.StopUserImportJob',
    description: 'Stops the user import job.',
    successDescription: 'Success',
  })
  .input(StopUserImportJobRequestSchema)
  .output(StopUserImportJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
