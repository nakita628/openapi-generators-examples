import { os } from '@orpc/server'
import { ListIdentitiesInputSchema, ListIdentitiesResponseSchema } from '../components'

export const postXAmzTargetAWSCognitoIdentityServiceListIdentities = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCognitoIdentityService.ListIdentities',
    description:
      '<p>Lists the identities in an identity pool.</p> <p>You must use AWS Developer credentials to call this API.</p>',
    successDescription: 'Success',
  })
  .input(ListIdentitiesInputSchema)
  .output(ListIdentitiesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
