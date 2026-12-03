import { os } from '@orpc/server'
import {
  DeleteBusinessReportScheduleRequestSchema,
  DeleteBusinessReportScheduleResponseSchema,
} from '../components'

export const postXAmzTargetAlexaForBusinessDeleteBusinessReportSchedule = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.DeleteBusinessReportSchedule',
    description: 'Deletes the recurring report delivery schedule with the specified schedule ARN.',
    successDescription: 'Success',
  })
  .input(DeleteBusinessReportScheduleRequestSchema)
  .output(DeleteBusinessReportScheduleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
