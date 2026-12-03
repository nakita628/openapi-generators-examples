import { os } from '@orpc/server'
import { GetGroupRequestSchema, GetGroupResponseSchema } from '../components'

export const postXAmzTargetAWSCognitoIdentityProviderServiceGetGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.GetGroup',
    description: '<p>Gets a group.</p> <p>Calling this action requires developer credentials.</p>',
    successDescription: 'Success',
  })
  .input(GetGroupRequestSchema)
  .output(GetGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
