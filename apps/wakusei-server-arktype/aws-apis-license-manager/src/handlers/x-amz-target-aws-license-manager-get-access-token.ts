import { os } from '@orpc/server'
import { GetAccessTokenRequestSchema, GetAccessTokenResponseSchema } from '../components'

export const postXAmzTargetAWSLicenseManagerGetAccessToken = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLicenseManager.GetAccessToken',
    description:
      'Gets a temporary access token to use with AssumeRoleWithWebIdentity. Access tokens are valid for one hour.',
    successDescription: 'Success',
  })
  .input(GetAccessTokenRequestSchema)
  .output(GetAccessTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
