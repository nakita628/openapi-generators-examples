import { os } from '@orpc/server'
import { UpdateTriggerRequestSchema, UpdateTriggerResponseSchema } from '../components'

export const postXAmzTargetAWSGlueUpdateTrigger = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.UpdateTrigger',
    description: 'Updates a trigger definition.',
    successDescription: 'Success',
  })
  .input(UpdateTriggerRequestSchema)
  .output(UpdateTriggerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
