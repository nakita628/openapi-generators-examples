import { os } from '@orpc/server'
import { PauseServiceRequestSchema, PauseServiceResponseSchema } from '../components'

export const postXAmzTargetAppRunnerPauseService = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AppRunner.PauseService',
    description:
      "<p>Pause an active App Runner service. App Runner reduces compute capacity for the service to zero and loses state (for example, ephemeral storage is removed).</p> <p>This is an asynchronous operation. On a successful call, you can use the returned <code>OperationId</code> and the <a>ListOperations</a> call to track the operation's progress.</p>",
    successDescription: 'Success',
  })
  .input(PauseServiceRequestSchema)
  .output(PauseServiceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
