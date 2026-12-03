import { os } from '@orpc/server'
import { DeleteConnectionRequestSchema, DeleteConnectionResponseSchema } from '../components'

export const postXAmzTargetAppRunnerDeleteConnection = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AppRunner.DeleteConnection',
    description:
      'Delete an App Runner connection. You must first ensure that there are no running App Runner services that use this connection. If there are any, the <code>DeleteConnection</code> action fails.',
    successDescription: 'Success',
  })
  .input(DeleteConnectionRequestSchema)
  .output(DeleteConnectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
