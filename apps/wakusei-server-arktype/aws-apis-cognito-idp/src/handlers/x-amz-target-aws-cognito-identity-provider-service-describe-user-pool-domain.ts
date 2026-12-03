import { os } from '@orpc/server'
import {
  DescribeUserPoolDomainRequestSchema,
  DescribeUserPoolDomainResponseSchema,
} from '../components'

export const postXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPoolDomain = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPoolDomain',
    description: 'Gets information about a domain.',
    successDescription: 'Success',
  })
  .input(DescribeUserPoolDomainRequestSchema)
  .output(DescribeUserPoolDomainResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
