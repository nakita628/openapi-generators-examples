import { os } from '@orpc/server'
import { GetIdentityPoolRolesInputSchema, GetIdentityPoolRolesResponseSchema } from '../components'

export const postXAmzTargetAWSCognitoIdentityServiceGetIdentityPoolRoles = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCognitoIdentityService.GetIdentityPoolRoles',
    description:
      '<p>Gets the roles for an identity pool.</p> <p>You must use AWS Developer credentials to call this API.</p>',
    successDescription: 'Success',
  })
  .input(GetIdentityPoolRolesInputSchema)
  .output(GetIdentityPoolRolesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
