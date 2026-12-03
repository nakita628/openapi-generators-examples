import { os } from '@orpc/server'
import { CreateServiceRequestSchema, CreateServiceResponseSchema } from '../components'

export const postXAmzTargetAppRunnerCreateService = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AppRunner.CreateService',
    description:
      '<p>Create an App Runner service. After the service is created, the action also automatically starts a deployment.</p> <p>This is an asynchronous operation. On a successful call, you can use the returned <code>OperationId</code> and the <a href="https://docs.aws.amazon.com/apprunner/latest/api/API_ListOperations.html">ListOperations</a> call to track the operation\'s progress.</p>',
    successDescription: 'Success',
  })
  .input(CreateServiceRequestSchema)
  .output(CreateServiceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
