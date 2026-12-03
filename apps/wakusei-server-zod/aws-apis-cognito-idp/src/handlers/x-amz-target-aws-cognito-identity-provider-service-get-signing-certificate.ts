import { os } from '@orpc/server'
import {
  GetSigningCertificateRequestSchema,
  GetSigningCertificateResponseSchema,
} from '../components'

export const postXAmzTargetAWSCognitoIdentityProviderServiceGetSigningCertificate = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.GetSigningCertificate',
    description:
      "<p>This method takes a user pool ID, and returns the signing certificate. The issued certificate is valid for 10 years from the date of issue.</p> <p>Amazon Cognito issues and assigns a new signing certificate annually. This process returns a new value in the response to <code>GetSigningCertificate</code>, but doesn't invalidate the original certificate.</p>",
    successDescription: 'Success',
  })
  .input(GetSigningCertificateRequestSchema)
  .output(GetSigningCertificateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
