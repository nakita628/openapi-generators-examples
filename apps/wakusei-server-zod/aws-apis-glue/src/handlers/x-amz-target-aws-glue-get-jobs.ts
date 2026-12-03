import { os } from '@orpc/server'
import * as z from 'zod'
import { GetJobsResponseSchema } from '../components'

export const postXAmzTargetAWSGlueGetJobs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetJobs',
    description: 'Retrieves all current job definitions.',
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(GetJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
