import { os } from '@orpc/server'
import {
  SetPrincipalTagAttributeMapInputSchema,
  SetPrincipalTagAttributeMapResponseSchema,
} from '../components'

export const postXAmzTargetAWSCognitoIdentityServiceSetPrincipalTagAttributeMap = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCognitoIdentityService.SetPrincipalTagAttributeMap',
    description:
      'You can use this operation to use default (username and clientID) attribute or custom attribute mappings.',
    successDescription: 'Success',
  })
  .input(SetPrincipalTagAttributeMapInputSchema)
  .output(SetPrincipalTagAttributeMapResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
