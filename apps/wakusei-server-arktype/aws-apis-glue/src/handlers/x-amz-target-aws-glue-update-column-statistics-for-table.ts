import { os } from '@orpc/server'
import {
  UpdateColumnStatisticsForTableRequestSchema,
  UpdateColumnStatisticsForTableResponseSchema,
} from '../components'

export const postXAmzTargetAWSGlueUpdateColumnStatisticsForTable = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.UpdateColumnStatisticsForTable',
    description:
      '<p>Creates or updates table statistics of columns.</p> <p>The Identity and Access Management (IAM) permission required for this operation is <code>UpdateTable</code>.</p>',
    successDescription: 'Success',
  })
  .input(UpdateColumnStatisticsForTableRequestSchema)
  .output(UpdateColumnStatisticsForTableResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
