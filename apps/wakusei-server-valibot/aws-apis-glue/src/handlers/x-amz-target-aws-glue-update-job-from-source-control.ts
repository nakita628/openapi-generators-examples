import { os } from '@orpc/server'
import {
  UpdateJobFromSourceControlRequestSchema,
  UpdateJobFromSourceControlResponseSchema,
} from '../components'

export const postXAmzTargetAWSGlueUpdateJobFromSourceControl = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.UpdateJobFromSourceControl',
    description:
      '<p>Synchronizes a job from the source control repository. This operation takes the job artifacts that are located in the remote repository and updates the Glue internal stores with these artifacts.</p> <p>This API supports optional parameters which take in the repository information.</p>',
    successDescription: 'Success',
  })
  .input(UpdateJobFromSourceControlRequestSchema)
  .output(UpdateJobFromSourceControlResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
