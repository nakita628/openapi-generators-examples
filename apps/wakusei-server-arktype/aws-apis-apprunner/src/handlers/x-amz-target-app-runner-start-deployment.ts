import { os } from '@orpc/server'
import { StartDeploymentRequestSchema, StartDeploymentResponseSchema } from '../components'

export const postXAmzTargetAppRunnerStartDeployment = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AppRunner.StartDeployment',
    description:
      "<p>Initiate a manual deployment of the latest commit in a source code repository or the latest image in a source image repository to an App Runner service.</p> <p>For a source code repository, App Runner retrieves the commit and builds a Docker image. For a source image repository, App Runner retrieves the latest Docker image. In both cases, App Runner then deploys the new image to your service and starts a new container instance.</p> <p>This is an asynchronous operation. On a successful call, you can use the returned <code>OperationId</code> and the <a>ListOperations</a> call to track the operation's progress.</p>",
    successDescription: 'Success',
  })
  .input(StartDeploymentRequestSchema)
  .output(StartDeploymentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
