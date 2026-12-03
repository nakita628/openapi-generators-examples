import { os } from '@orpc/server'
import { StartTriggerRequestSchema, StartTriggerResponseSchema } from '../components'

export const postXAmzTargetAWSGlueStartTrigger = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.StartTrigger',
    description:
      'Starts an existing trigger. See <a href="https://docs.aws.amazon.com/glue/latest/dg/trigger-job.html">Triggering Jobs</a> for information about how different types of trigger are started.',
    successDescription: 'Success',
  })
  .input(StartTriggerRequestSchema)
  .output(StartTriggerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
