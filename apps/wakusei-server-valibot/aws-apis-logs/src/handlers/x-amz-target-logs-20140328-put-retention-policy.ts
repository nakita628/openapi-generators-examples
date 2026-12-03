import { os } from '@orpc/server'
import { PutRetentionPolicyRequestSchema } from '../components'

export const postXAmzTargetLogs20140328PutRetentionPolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Logs_20140328.PutRetentionPolicy',
    description:
      '<p>Sets the retention of the specified log group. With a retention policy, you can configure the number of days for which to retain log events in the specified log group.</p> <note> <p>CloudWatch Logs doesn’t immediately delete log events when they reach their retention setting. It typically takes up to 72 hours after that before log events are deleted, but in rare situations might take longer.</p> <p>To illustrate, imagine that you change a log group to have a longer retention setting when it contains log events that are past the expiration date, but haven’t been deleted. Those log events will take up to 72 hours to be deleted after the new retention date is reached. To make sure that log data is deleted permanently, keep a log group at its lower retention setting until 72 hours after the previous retention period ends. Alternatively, wait to change the retention setting until you confirm that the earlier log events are deleted. </p> </note>',
    successDescription: 'Success',
  })
  .input(PutRetentionPolicyRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
