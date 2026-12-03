import { os } from '@orpc/server'
import {
  UpdateBusinessReportScheduleRequestSchema,
  UpdateBusinessReportScheduleResponseSchema,
} from '../components'

export const postXAmzTargetAlexaForBusinessUpdateBusinessReportSchedule = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.UpdateBusinessReportSchedule',
    description:
      'Updates the configuration of the report delivery schedule with the specified schedule ARN.',
    successDescription: 'Success',
  })
  .input(UpdateBusinessReportScheduleRequestSchema)
  .output(UpdateBusinessReportScheduleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
