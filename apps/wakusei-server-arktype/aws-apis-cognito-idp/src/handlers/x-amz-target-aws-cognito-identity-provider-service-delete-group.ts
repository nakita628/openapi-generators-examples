import { os } from '@orpc/server'
import { DeleteGroupRequestSchema } from '../components'

export const postXAmzTargetAWSCognitoIdentityProviderServiceDeleteGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteGroup',
    description:
      '<p>Deletes a group.</p> <p>Calling this action requires developer credentials.</p>',
    successDescription: 'Success',
  })
  .input(DeleteGroupRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
