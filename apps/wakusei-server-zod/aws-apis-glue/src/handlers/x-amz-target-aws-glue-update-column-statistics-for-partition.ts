import { os } from '@orpc/server'
import {
  UpdateColumnStatisticsForPartitionRequestSchema,
  UpdateColumnStatisticsForPartitionResponseSchema,
} from '../components'

export const postXAmzTargetAWSGlueUpdateColumnStatisticsForPartition = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.UpdateColumnStatisticsForPartition',
    description:
      '<p>Creates or updates partition statistics of columns.</p> <p>The Identity and Access Management (IAM) permission required for this operation is <code>UpdatePartition</code>.</p>',
    successDescription: 'Success',
  })
  .input(UpdateColumnStatisticsForPartitionRequestSchema)
  .output(UpdateColumnStatisticsForPartitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
