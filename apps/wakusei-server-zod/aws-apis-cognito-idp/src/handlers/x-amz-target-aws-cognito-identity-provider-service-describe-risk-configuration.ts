import { os } from '@orpc/server'
import {
  DescribeRiskConfigurationRequestSchema,
  DescribeRiskConfigurationResponseSchema,
} from '../components'

export const postXAmzTargetAWSCognitoIdentityProviderServiceDescribeRiskConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeRiskConfiguration',
    description: 'Describes the risk configuration.',
    successDescription: 'Success',
  })
  .input(DescribeRiskConfigurationRequestSchema)
  .output(DescribeRiskConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
