import { os } from '@orpc/server'
import { DeleteIdentitiesInputSchema, DeleteIdentitiesResponseSchema } from '../components'

export const postXAmzTargetAWSCognitoIdentityServiceDeleteIdentities = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCognitoIdentityService.DeleteIdentities',
    description:
      '<p>Deletes identities from an identity pool. You can specify a list of 1-60 identities that you want to delete.</p> <p>You must use AWS Developer credentials to call this API.</p>',
    successDescription: 'Success',
  })
  .input(DeleteIdentitiesInputSchema)
  .output(DeleteIdentitiesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
