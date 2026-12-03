import { os } from '@orpc/server'
import { UnlinkDeveloperIdentityInputSchema } from '../components'

export const postXAmzTargetAWSCognitoIdentityServiceUnlinkDeveloperIdentity = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCognitoIdentityService.UnlinkDeveloperIdentity',
    description:
      '<p>Unlinks a <code>DeveloperUserIdentifier</code> from an existing identity. Unlinked developer users will be considered new identities next time they are seen. If, for a given Cognito identity, you remove all federated identities as well as the developer user identifier, the Cognito identity becomes inaccessible.</p> <p>You must use AWS Developer credentials to call this API.</p>',
    successDescription: 'Success',
  })
  .input(UnlinkDeveloperIdentityInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
