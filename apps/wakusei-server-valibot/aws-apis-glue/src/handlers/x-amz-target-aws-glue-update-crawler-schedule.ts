import { os } from '@orpc/server'
import {
  UpdateCrawlerScheduleRequestSchema,
  UpdateCrawlerScheduleResponseSchema,
} from '../components'

export const postXAmzTargetAWSGlueUpdateCrawlerSchedule = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.UpdateCrawlerSchedule',
    description: 'Updates the schedule of a crawler using a <code>cron</code> expression. ',
    successDescription: 'Success',
  })
  .input(UpdateCrawlerScheduleRequestSchema)
  .output(UpdateCrawlerScheduleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
