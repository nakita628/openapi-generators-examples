import { os } from '@orpc/server'
import {
  DescribeBatchLoadTaskRequestSchema,
  DescribeBatchLoadTaskResponseSchema,
} from '../components'

export const postXAmzTargetTimestream20181101DescribeBatchLoadTask = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Timestream_20181101.DescribeBatchLoadTask',
    description:
      'Returns information about the batch load task, including configurations, mappings, progress, and other details. <a href="https://docs.aws.amazon.com/timestream/latest/developerguide/ts-limits.html">Service quotas apply</a>. See <a href="https://docs.aws.amazon.com/timestream/latest/developerguide/code-samples.describe-batch-load.html">code sample</a> for details.',
    successDescription: 'Success',
  })
  .input(DescribeBatchLoadTaskRequestSchema)
  .output(DescribeBatchLoadTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
