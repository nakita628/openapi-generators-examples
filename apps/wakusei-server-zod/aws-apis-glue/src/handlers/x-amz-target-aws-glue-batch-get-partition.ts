import { os } from '@orpc/server'
import { BatchGetPartitionRequestSchema, BatchGetPartitionResponseSchema } from '../components'

export const postXAmzTargetAWSGlueBatchGetPartition = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.BatchGetPartition',
    description: 'Retrieves partitions in a batch request.',
    successDescription: 'Success',
  })
  .input(BatchGetPartitionRequestSchema)
  .output(BatchGetPartitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
