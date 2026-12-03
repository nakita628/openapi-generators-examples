import { os } from '@orpc/server'
import {
  GetColumnStatisticsForTableRequestSchema,
  GetColumnStatisticsForTableResponseSchema,
} from '../components'

export const postXAmzTargetAWSGlueGetColumnStatisticsForTable = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetColumnStatisticsForTable',
    description:
      '<p>Retrieves table statistics of columns.</p> <p>The Identity and Access Management (IAM) permission required for this operation is <code>GetTable</code>.</p>',
    successDescription: 'Success',
  })
  .input(GetColumnStatisticsForTableRequestSchema)
  .output(GetColumnStatisticsForTableResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
