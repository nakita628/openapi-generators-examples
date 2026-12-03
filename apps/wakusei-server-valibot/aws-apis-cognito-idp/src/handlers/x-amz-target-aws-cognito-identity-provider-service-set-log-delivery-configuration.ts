import { os } from '@orpc/server'
import {
  SetLogDeliveryConfigurationRequestSchema,
  SetLogDeliveryConfigurationResponseSchema,
} from '../components'

export const postXAmzTargetAWSCognitoIdentityProviderServiceSetLogDeliveryConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.SetLogDeliveryConfiguration',
    description: 'Sets up or modifies the detailed activity logging configuration of a user pool.',
    successDescription: 'Success',
  })
  .input(SetLogDeliveryConfigurationRequestSchema)
  .output(SetLogDeliveryConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
