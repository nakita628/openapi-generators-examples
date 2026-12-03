import { os } from '@orpc/server'
import {
  DeleteColumnStatisticsForTableRequestSchema,
  DeleteColumnStatisticsForTableResponseSchema,
} from '../components'

export const postXAmzTargetAWSGlueDeleteColumnStatisticsForTable = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForTable',
    description:
      '<p>Retrieves table statistics of columns.</p> <p>The Identity and Access Management (IAM) permission required for this operation is <code>DeleteTable</code>.</p>',
    successDescription: 'Success',
  })
  .input(DeleteColumnStatisticsForTableRequestSchema)
  .output(DeleteColumnStatisticsForTableResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
