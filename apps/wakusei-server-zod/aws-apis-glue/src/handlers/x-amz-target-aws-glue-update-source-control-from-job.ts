import { os } from '@orpc/server'
import {
  UpdateSourceControlFromJobRequestSchema,
  UpdateSourceControlFromJobResponseSchema,
} from '../components'

export const postXAmzTargetAWSGlueUpdateSourceControlFromJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.UpdateSourceControlFromJob',
    description:
      '<p>Synchronizes a job to the source control repository. This operation takes the job artifacts from the Glue internal stores and makes a commit to the remote repository that is configured on the job.</p> <p>This API supports optional parameters which take in the repository information.</p>',
    successDescription: 'Success',
  })
  .input(UpdateSourceControlFromJobRequestSchema)
  .output(UpdateSourceControlFromJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
