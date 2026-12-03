import { os } from '@orpc/server'
import { CreateIdentityPoolInputSchema, IdentityPoolSchema } from '../components'

export const postXAmzTargetAWSCognitoIdentityServiceCreateIdentityPool = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCognitoIdentityService.CreateIdentityPool',
    description:
      '<p>Creates a new identity pool. The identity pool is a store of user identity information that is specific to your AWS account. The keys for <code>SupportedLoginProviders</code> are as follows:</p> <ul> <li> <p>Facebook: <code>graph.facebook.com</code> </p> </li> <li> <p>Google: <code>accounts.google.com</code> </p> </li> <li> <p>Amazon: <code>www.amazon.com</code> </p> </li> <li> <p>Twitter: <code>api.twitter.com</code> </p> </li> <li> <p>Digits: <code>www.digits.com</code> </p> </li> </ul> <p>You must use AWS Developer credentials to call this API.</p>',
    successDescription: 'Success',
  })
  .input(CreateIdentityPoolInputSchema)
  .output(IdentityPoolSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
