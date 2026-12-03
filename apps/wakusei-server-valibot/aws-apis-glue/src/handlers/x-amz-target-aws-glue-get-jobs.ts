import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetJobsResponseSchema } from '../components'

export const postXAmzTargetAWSGlueGetJobs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetJobs',
    description: 'Retrieves all current job definitions.',
    successDescription: 'Success',
  })
  .input(v.object({ MaxResults: v.optional(v.string()), NextToken: v.optional(v.string()) }))
  .output(GetJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
