import { os } from '@orpc/server'
import { CreateTriggerRequestSchema, CreateTriggerResponseSchema } from '../components'

export const postXAmzTargetAWSGlueCreateTrigger = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.CreateTrigger',
    description: 'Creates a new trigger.',
    successDescription: 'Success',
  })
  .input(CreateTriggerRequestSchema)
  .output(CreateTriggerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
