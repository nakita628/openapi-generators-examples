import { os } from '@orpc/server'
import {
  BatchDeletePartitionRequestSchema,
  BatchDeletePartitionResponseSchema,
} from '../components'

export const postXAmzTargetAWSGlueBatchDeletePartition = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.BatchDeletePartition',
    description: 'Deletes one or more partitions in a batch operation.',
    successDescription: 'Success',
  })
  .input(BatchDeletePartitionRequestSchema)
  .output(BatchDeletePartitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
