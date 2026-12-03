import { os } from '@orpc/server'
import { GetComputeAuthTokenInputSchema, GetComputeAuthTokenOutputSchema } from '../components'

export const postXAmzTargetGameLiftGetComputeAuthToken = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GameLift.GetComputeAuthToken',
    description:
      'Requests an authentication token from Amazon GameLift. The authentication token is used by your game server to authenticate with Amazon GameLift. Each authentication token has an expiration time. To continue using the compute resource to host your game server, regularly retrieve a new authorization token.',
    successDescription: 'Success',
  })
  .input(GetComputeAuthTokenInputSchema)
  .output(GetComputeAuthTokenOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
