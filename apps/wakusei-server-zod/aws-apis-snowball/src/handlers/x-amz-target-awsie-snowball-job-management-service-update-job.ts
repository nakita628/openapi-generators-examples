import { os } from '@orpc/server'
import { UpdateJobRequestSchema, UpdateJobResultSchema } from '../components'

export const postXAmzTargetAWSIESnowballJobManagementServiceUpdateJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSIESnowballJobManagementService.UpdateJob',
    description:
      "While a job's <code>JobState</code> value is <code>New</code>, you can update some of the information associated with a job. Once the job changes to a different job state, usually within 60 minutes of the job being created, this action is no longer available.",
    successDescription: 'Success',
  })
  .input(UpdateJobRequestSchema)
  .output(UpdateJobResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
