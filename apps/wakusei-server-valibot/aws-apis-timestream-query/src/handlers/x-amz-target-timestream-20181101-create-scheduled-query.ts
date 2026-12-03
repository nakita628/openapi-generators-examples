import { os } from '@orpc/server'
import {
  CreateScheduledQueryRequestSchema,
  CreateScheduledQueryResponseSchema,
} from '../components'

export const postXAmzTargetTimestream20181101CreateScheduledQuery = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Timestream_20181101.CreateScheduledQuery',
    description:
      ' Create a scheduled query that will be run on your behalf at the configured schedule. Timestream assumes the execution role provided as part of the <code>ScheduledQueryExecutionRoleArn</code> parameter to run the query. You can use the <code>NotificationConfiguration</code> parameter to configure notification for your scheduled query operations.',
    successDescription: 'Success',
  })
  .input(CreateScheduledQueryRequestSchema)
  .output(CreateScheduledQueryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
