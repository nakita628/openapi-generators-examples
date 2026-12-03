import { os } from '@orpc/server'
import { UnlinkIdentityInputSchema } from '../components'

export const postXAmzTargetAWSCognitoIdentityServiceUnlinkIdentity = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCognitoIdentityService.UnlinkIdentity',
    description:
      '<p>Unlinks a federated identity from an existing account. Unlinked logins will be considered new identities next time they are seen. Removing the last linked login will make this identity inaccessible.</p> <p>This is a public API. You do not need any credentials to call this API.</p>',
    successDescription: 'Success',
  })
  .input(UnlinkIdentityInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
