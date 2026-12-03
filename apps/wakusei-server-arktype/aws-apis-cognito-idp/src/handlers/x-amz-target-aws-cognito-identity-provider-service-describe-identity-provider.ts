import { os } from '@orpc/server'
import {
  DescribeIdentityProviderRequestSchema,
  DescribeIdentityProviderResponseSchema,
} from '../components'

export const postXAmzTargetAWSCognitoIdentityProviderServiceDescribeIdentityProvider = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeIdentityProvider',
    description: 'Gets information about a specific IdP.',
    successDescription: 'Success',
  })
  .input(DescribeIdentityProviderRequestSchema)
  .output(DescribeIdentityProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
