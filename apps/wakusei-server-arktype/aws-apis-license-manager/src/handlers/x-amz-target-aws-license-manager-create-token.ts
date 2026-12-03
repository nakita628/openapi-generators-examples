import { os } from '@orpc/server'
import { CreateTokenRequestSchema, CreateTokenResponseSchema } from '../components'

export const postXAmzTargetAWSLicenseManagerCreateToken = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLicenseManager.CreateToken',
    description:
      '<p>Creates a long-lived token.</p> <p>A refresh token is a JWT token used to get an access token. With an access token, you can call AssumeRoleWithWebIdentity to get role credentials that you can use to call License Manager to manage the specified license.</p>',
    successDescription: 'Success',
  })
  .input(CreateTokenRequestSchema)
  .output(CreateTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
