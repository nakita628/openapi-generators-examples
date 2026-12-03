import { os } from '@orpc/server'
import {
  BatchUpdatePartitionRequestSchema,
  BatchUpdatePartitionResponseSchema,
} from '../components'

export const postXAmzTargetAWSGlueBatchUpdatePartition = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.BatchUpdatePartition',
    description: 'Updates one or more partitions in a batch operation.',
    successDescription: 'Success',
  })
  .input(BatchUpdatePartitionRequestSchema)
  .output(BatchUpdatePartitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
