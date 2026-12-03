import { os } from '@orpc/server'
import { TestMetricFilterRequestSchema, TestMetricFilterResponseSchema } from '../components'

export const postXAmzTargetLogs20140328TestMetricFilter = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Logs_20140328.TestMetricFilter',
    description:
      'Tests the filter pattern of a metric filter against a sample of log event messages. You can use this operation to validate the correctness of a metric filter pattern.',
    successDescription: 'Success',
  })
  .input(TestMetricFilterRequestSchema)
  .output(TestMetricFilterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
