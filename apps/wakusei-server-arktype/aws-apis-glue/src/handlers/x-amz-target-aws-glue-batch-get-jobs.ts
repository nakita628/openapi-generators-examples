import { os } from '@orpc/server'
import { BatchGetJobsRequestSchema, BatchGetJobsResponseSchema } from '../components'

export const postXAmzTargetAWSGlueBatchGetJobs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.BatchGetJobs',
    description:
      'Returns a list of resource metadata for a given list of job names. After calling the <code>ListJobs</code> operation, you can call this operation to access the data to which you have been granted permissions. This operation supports all IAM permissions, including permission conditions that uses tags. ',
    successDescription: 'Success',
  })
  .input(BatchGetJobsRequestSchema)
  .output(BatchGetJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
