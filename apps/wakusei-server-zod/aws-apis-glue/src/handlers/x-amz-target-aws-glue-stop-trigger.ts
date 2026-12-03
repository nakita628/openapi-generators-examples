import { os } from '@orpc/server'
import { StopTriggerRequestSchema, StopTriggerResponseSchema } from '../components'

export const postXAmzTargetAWSGlueStopTrigger = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.StopTrigger',
    description: 'Stops a specified trigger.',
    successDescription: 'Success',
  })
  .input(StopTriggerRequestSchema)
  .output(StopTriggerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
