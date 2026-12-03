import { os } from '@orpc/server'
import { GetIdInputSchema, GetIdResponseSchema } from '../components'

export const postXAmzTargetAWSCognitoIdentityServiceGetId = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCognitoIdentityService.GetId',
    description:
      '<p>Generates (or retrieves) a Cognito ID. Supplying multiple logins will create an implicit linked account.</p> <p>This is a public API. You do not need any credentials to call this API.</p>',
    successDescription: 'Success',
  })
  .input(GetIdInputSchema)
  .output(GetIdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
