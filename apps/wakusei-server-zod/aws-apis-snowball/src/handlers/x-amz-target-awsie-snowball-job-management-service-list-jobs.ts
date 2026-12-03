import { os } from '@orpc/server'
import * as z from 'zod'
import { ListJobsResultSchema } from '../components'

export const postXAmzTargetAWSIESnowballJobManagementServiceListJobs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSIESnowballJobManagementService.ListJobs',
    description:
      "Returns an array of <code>JobListEntry</code> objects of the specified length. Each <code>JobListEntry</code> object contains a job's state, a job's ID, and a value that indicates whether the job is a job part, in the case of export jobs. Calling this API action in one of the US regions will return jobs from the list of all jobs associated with this account in all US regions.",
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(ListJobsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
