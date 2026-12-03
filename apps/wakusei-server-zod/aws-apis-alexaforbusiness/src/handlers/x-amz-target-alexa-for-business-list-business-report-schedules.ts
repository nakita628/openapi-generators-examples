import { os } from '@orpc/server'
import * as z from 'zod'
import { ListBusinessReportSchedulesResponseSchema } from '../components'

export const postXAmzTargetAlexaForBusinessListBusinessReportSchedules = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.ListBusinessReportSchedules',
    description:
      'Lists the details of the schedules that a user configured. A download URL of the report associated with each schedule is returned every time this action is called. A new download URL is returned each time, and is valid for 24 hours.',
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(ListBusinessReportSchedulesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
