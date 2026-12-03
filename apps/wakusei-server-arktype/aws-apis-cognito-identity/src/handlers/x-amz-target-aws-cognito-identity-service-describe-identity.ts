import { os } from '@orpc/server'
import { DescribeIdentityInputSchema, IdentityDescriptionSchema } from '../components'

export const postXAmzTargetAWSCognitoIdentityServiceDescribeIdentity = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCognitoIdentityService.DescribeIdentity',
    description:
      '<p>Returns metadata related to the given identity, including when the identity was created and any associated linked logins.</p> <p>You must use AWS Developer credentials to call this API.</p>',
    successDescription: 'Success',
  })
  .input(DescribeIdentityInputSchema)
  .output(IdentityDescriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
