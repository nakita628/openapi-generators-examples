import { os } from '@orpc/server'
import {
  DeleteColumnStatisticsForPartitionRequestSchema,
  DeleteColumnStatisticsForPartitionResponseSchema,
} from '../components'

export const postXAmzTargetAWSGlueDeleteColumnStatisticsForPartition = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForPartition',
    description:
      '<p>Delete the partition column statistics of a column.</p> <p>The Identity and Access Management (IAM) permission required for this operation is <code>DeletePartition</code>.</p>',
    successDescription: 'Success',
  })
  .input(DeleteColumnStatisticsForPartitionRequestSchema)
  .output(DeleteColumnStatisticsForPartitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
