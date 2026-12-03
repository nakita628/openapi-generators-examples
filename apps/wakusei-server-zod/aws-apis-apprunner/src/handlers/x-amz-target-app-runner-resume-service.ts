import { os } from '@orpc/server'
import { ResumeServiceRequestSchema, ResumeServiceResponseSchema } from '../components'

export const postXAmzTargetAppRunnerResumeService = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AppRunner.ResumeService',
    description:
      "<p>Resume an active App Runner service. App Runner provisions compute capacity for the service.</p> <p>This is an asynchronous operation. On a successful call, you can use the returned <code>OperationId</code> and the <a>ListOperations</a> call to track the operation's progress.</p>",
    successDescription: 'Success',
  })
  .input(ResumeServiceRequestSchema)
  .output(ResumeServiceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
