import { os } from '@orpc/server'
import {
  GetPrincipalTagAttributeMapInputSchema,
  GetPrincipalTagAttributeMapResponseSchema,
} from '../components'

export const postXAmzTargetAWSCognitoIdentityServiceGetPrincipalTagAttributeMap = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCognitoIdentityService.GetPrincipalTagAttributeMap',
    description:
      'Use <code>GetPrincipalTagAttributeMap</code> to list all mappings between <code>PrincipalTags</code> and user attributes.',
    successDescription: 'Success',
  })
  .input(GetPrincipalTagAttributeMapInputSchema)
  .output(GetPrincipalTagAttributeMapResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
