import { os } from '@orpc/server'
import { DeleteLogGroupRequestSchema } from '../components'

export const postXAmzTargetLogs20140328DeleteLogGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Logs_20140328.DeleteLogGroup',
    description:
      'Deletes the specified log group and permanently deletes all the archived log events associated with the log group.',
    successDescription: 'Success',
  })
  .input(DeleteLogGroupRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
