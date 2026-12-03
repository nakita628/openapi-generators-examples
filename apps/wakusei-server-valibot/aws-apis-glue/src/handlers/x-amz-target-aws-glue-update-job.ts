import { os } from '@orpc/server'
import { UpdateJobRequestSchema, UpdateJobResponseSchema } from '../components'

export const postXAmzTargetAWSGlueUpdateJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.UpdateJob',
    description:
      'Updates an existing job definition. The previous job definition is completely overwritten by this information.',
    successDescription: 'Success',
  })
  .input(UpdateJobRequestSchema)
  .output(UpdateJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
