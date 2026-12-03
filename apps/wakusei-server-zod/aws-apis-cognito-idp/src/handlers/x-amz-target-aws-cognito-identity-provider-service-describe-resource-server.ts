import { os } from '@orpc/server'
import {
  DescribeResourceServerRequestSchema,
  DescribeResourceServerResponseSchema,
} from '../components'

export const postXAmzTargetAWSCognitoIdentityProviderServiceDescribeResourceServer = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeResourceServer',
    description: 'Describes a resource server.',
    successDescription: 'Success',
  })
  .input(DescribeResourceServerRequestSchema)
  .output(DescribeResourceServerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
