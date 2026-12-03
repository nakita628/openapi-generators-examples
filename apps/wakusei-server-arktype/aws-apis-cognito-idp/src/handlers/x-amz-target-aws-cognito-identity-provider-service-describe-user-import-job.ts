import { os } from '@orpc/server'
import {
  DescribeUserImportJobRequestSchema,
  DescribeUserImportJobResponseSchema,
} from '../components'

export const postXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserImportJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserImportJob',
    description: 'Describes the user import job.',
    successDescription: 'Success',
  })
  .input(DescribeUserImportJobRequestSchema)
  .output(DescribeUserImportJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
