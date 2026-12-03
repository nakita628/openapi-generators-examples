import { os } from '@orpc/server'
import {
  GetAuthorizationTokenRequestSchema,
  GetAuthorizationTokenResponseSchema,
} from '../components'

export const postXAmzTargetSpencerFrontendServiceGetAuthorizationToken = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SpencerFrontendService.GetAuthorizationToken',
    description:
      'Retrieves an authorization token. An authorization token represents your IAM authentication credentials. You can use it to access any Amazon ECR registry that your IAM principal has access to. The authorization token is valid for 12 hours. This API requires the <code>ecr-public:GetAuthorizationToken</code> and <code>sts:GetServiceBearerToken</code> permissions.',
    successDescription: 'Success',
  })
  .input(GetAuthorizationTokenRequestSchema)
  .output(GetAuthorizationTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
