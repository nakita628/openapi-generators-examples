import { os } from '@orpc/server'
import {
  GetLogDeliveryConfigurationRequestSchema,
  GetLogDeliveryConfigurationResponseSchema,
} from '../components'

export const postXAmzTargetAWSCognitoIdentityProviderServiceGetLogDeliveryConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.GetLogDeliveryConfiguration',
    description: 'Gets the detailed activity logging configuration for a user pool.',
    successDescription: 'Success',
  })
  .input(GetLogDeliveryConfigurationRequestSchema)
  .output(GetLogDeliveryConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
