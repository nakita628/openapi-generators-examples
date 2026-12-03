import { os } from '@orpc/server'
import { DeleteLogStreamRequestSchema } from '../components'

export const postXAmzTargetLogs20140328DeleteLogStream = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Logs_20140328.DeleteLogStream',
    description:
      'Deletes the specified log stream and permanently deletes all the archived log events associated with the log stream.',
    successDescription: 'Success',
  })
  .input(DeleteLogStreamRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
