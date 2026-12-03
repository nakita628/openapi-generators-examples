import { os } from '@orpc/server'
import { DeleteServiceRequestSchema, DeleteServiceResponseSchema } from '../components'

export const postXAmzTargetAppRunnerDeleteService = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AppRunner.DeleteService',
    description:
      "<p>Delete an App Runner service.</p> <p>This is an asynchronous operation. On a successful call, you can use the returned <code>OperationId</code> and the <a>ListOperations</a> call to track the operation's progress.</p> <note> <p>Make sure that you don't have any active VPCIngressConnections associated with the service you want to delete. </p> </note>",
    successDescription: 'Success',
  })
  .input(DeleteServiceRequestSchema)
  .output(DeleteServiceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
