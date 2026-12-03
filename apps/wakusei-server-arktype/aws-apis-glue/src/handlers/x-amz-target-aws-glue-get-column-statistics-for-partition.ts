import { os } from '@orpc/server'
import {
  GetColumnStatisticsForPartitionRequestSchema,
  GetColumnStatisticsForPartitionResponseSchema,
} from '../components'

export const postXAmzTargetAWSGlueGetColumnStatisticsForPartition = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetColumnStatisticsForPartition',
    description:
      '<p>Retrieves partition statistics of columns.</p> <p>The Identity and Access Management (IAM) permission required for this operation is <code>GetPartition</code>.</p>',
    successDescription: 'Success',
  })
  .input(GetColumnStatisticsForPartitionRequestSchema)
  .output(GetColumnStatisticsForPartitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
