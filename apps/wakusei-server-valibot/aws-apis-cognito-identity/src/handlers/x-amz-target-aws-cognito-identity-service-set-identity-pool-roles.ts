import { os } from '@orpc/server'
import { SetIdentityPoolRolesInputSchema } from '../components'

export const postXAmzTargetAWSCognitoIdentityServiceSetIdentityPoolRoles = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCognitoIdentityService.SetIdentityPoolRoles',
    description:
      '<p>Sets the roles for an identity pool. These roles are used when making calls to <a>GetCredentialsForIdentity</a> action.</p> <p>You must use AWS Developer credentials to call this API.</p>',
    successDescription: 'Success',
  })
  .input(SetIdentityPoolRolesInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
