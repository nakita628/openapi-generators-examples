import { os } from '@orpc/server'
import {
  BatchCreatePartitionRequestSchema,
  BatchCreatePartitionResponseSchema,
} from '../components'

export const postXAmzTargetAWSGlueBatchCreatePartition = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.BatchCreatePartition',
    description: 'Creates one or more partitions in a batch operation.',
    successDescription: 'Success',
  })
  .input(BatchCreatePartitionRequestSchema)
  .output(BatchCreatePartitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
