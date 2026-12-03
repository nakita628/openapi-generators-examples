import { os } from '@orpc/server'
import { UpdateServiceRequestSchema, UpdateServiceResponseSchema } from '../components'

export const postXAmzTargetAppRunnerUpdateService = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AppRunner.UpdateService',
    description:
      "<p>Update an App Runner service. You can update the source configuration and instance configuration of the service. You can also update the ARN of the auto scaling configuration resource that's associated with the service. However, you can't change the name or the encryption configuration of the service. These can be set only when you create the service.</p> <p>To update the tags applied to your service, use the separate actions <a>TagResource</a> and <a>UntagResource</a>.</p> <p>This is an asynchronous operation. On a successful call, you can use the returned <code>OperationId</code> and the <a>ListOperations</a> call to track the operation's progress.</p>",
    successDescription: 'Success',
  })
  .input(UpdateServiceRequestSchema)
  .output(UpdateServiceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
