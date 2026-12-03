import { os } from '@orpc/server'
import {
  CreateBusinessReportScheduleRequestSchema,
  CreateBusinessReportScheduleResponseSchema,
} from '../components'

export const postXAmzTargetAlexaForBusinessCreateBusinessReportSchedule = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.CreateBusinessReportSchedule',
    description:
      'Creates a recurring schedule for usage reports to deliver to the specified S3 location with a specified daily or weekly interval.',
    successDescription: 'Success',
  })
  .input(CreateBusinessReportScheduleRequestSchema)
  .output(CreateBusinessReportScheduleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
