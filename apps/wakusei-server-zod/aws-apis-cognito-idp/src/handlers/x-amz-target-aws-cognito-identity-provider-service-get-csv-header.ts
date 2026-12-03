import { os } from '@orpc/server'
import { GetCSVHeaderRequestSchema, GetCSVHeaderResponseSchema } from '../components'

export const postXAmzTargetAWSCognitoIdentityProviderServiceGetCSVHeader = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.GetCSVHeader',
    description:
      'Gets the header information for the comma-separated value (CSV) file to be used as input for the user import job.',
    successDescription: 'Success',
  })
  .input(GetCSVHeaderRequestSchema)
  .output(GetCSVHeaderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
