import { os } from '@orpc/server'
import { StartUserImportJobRequestSchema, StartUserImportJobResponseSchema } from '../components'

export const postXAmzTargetAWSCognitoIdentityProviderServiceStartUserImportJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.StartUserImportJob',
    description: 'Starts the user import.',
    successDescription: 'Success',
  })
  .input(StartUserImportJobRequestSchema)
  .output(StartUserImportJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
