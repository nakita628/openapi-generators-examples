import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetJobsResponseSchema } from '../components'

export const postXAmzTargetAWSGlueGetJobs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetJobs',
    description: 'Retrieves all current job definitions.',
    successDescription: 'Success',
  })
  .input(type({ 'MaxResults?': type('string'), 'NextToken?': type('string') }))
  .output(GetJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
