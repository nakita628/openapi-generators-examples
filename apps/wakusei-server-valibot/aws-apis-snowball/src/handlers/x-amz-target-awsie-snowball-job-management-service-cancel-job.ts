import { os } from '@orpc/server'
import { CancelJobRequestSchema, CancelJobResultSchema } from '../components'

export const postXAmzTargetAWSIESnowballJobManagementServiceCancelJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSIESnowballJobManagementService.CancelJob',
    description:
      "Cancels the specified job. You can only cancel a job before its <code>JobState</code> value changes to <code>PreparingAppliance</code>. Requesting the <code>ListJobs</code> or <code>DescribeJob</code> action returns a job's <code>JobState</code> as part of the response element data returned.",
    successDescription: 'Success',
  })
  .input(CancelJobRequestSchema)
  .output(CancelJobResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
