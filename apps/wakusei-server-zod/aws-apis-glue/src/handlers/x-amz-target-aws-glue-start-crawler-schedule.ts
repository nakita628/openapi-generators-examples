import { os } from '@orpc/server'
import {
  StartCrawlerScheduleRequestSchema,
  StartCrawlerScheduleResponseSchema,
} from '../components'

export const postXAmzTargetAWSGlueStartCrawlerSchedule = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.StartCrawlerSchedule',
    description:
      'Changes the schedule state of the specified crawler to <code>SCHEDULED</code>, unless the crawler is already running or the schedule state is already <code>SCHEDULED</code>.',
    successDescription: 'Success',
  })
  .input(StartCrawlerScheduleRequestSchema)
  .output(StartCrawlerScheduleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
