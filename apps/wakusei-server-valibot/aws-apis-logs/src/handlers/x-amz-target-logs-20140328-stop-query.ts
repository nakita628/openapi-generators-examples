import { os } from '@orpc/server'
import { StopQueryRequestSchema, StopQueryResponseSchema } from '../components'

export const postXAmzTargetLogs20140328StopQuery = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Logs_20140328.StopQuery',
    description:
      'Stops a CloudWatch Logs Insights query that is in progress. If the query has already ended, the operation returns an error indicating that the specified query is not running.',
    successDescription: 'Success',
  })
  .input(StopQueryRequestSchema)
  .output(StopQueryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
