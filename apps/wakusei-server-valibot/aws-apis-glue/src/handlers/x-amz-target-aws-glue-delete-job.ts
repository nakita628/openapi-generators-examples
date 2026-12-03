import { os } from '@orpc/server'
import { DeleteJobRequestSchema, DeleteJobResponseSchema } from '../components'

export const postXAmzTargetAWSGlueDeleteJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.DeleteJob',
    description:
      'Deletes a specified job definition. If the job definition is not found, no exception is thrown.',
    successDescription: 'Success',
  })
  .input(DeleteJobRequestSchema)
  .output(DeleteJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
