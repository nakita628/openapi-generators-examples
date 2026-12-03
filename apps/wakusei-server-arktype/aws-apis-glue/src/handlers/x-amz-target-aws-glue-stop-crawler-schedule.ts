import { os } from '@orpc/server'
import { StopCrawlerScheduleRequestSchema, StopCrawlerScheduleResponseSchema } from '../components'

export const postXAmzTargetAWSGlueStopCrawlerSchedule = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.StopCrawlerSchedule',
    description:
      'Sets the schedule state of the specified crawler to <code>NOT_SCHEDULED</code>, but does not stop the crawler if it is already running.',
    successDescription: 'Success',
  })
  .input(StopCrawlerScheduleRequestSchema)
  .output(StopCrawlerScheduleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
