import { os } from '@orpc/server'
import { GetTriggerRequestSchema, GetTriggerResponseSchema } from '../components'

export const postXAmzTargetAWSGlueGetTrigger = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetTrigger',
    description: 'Retrieves the definition of a trigger.',
    successDescription: 'Success',
  })
  .input(GetTriggerRequestSchema)
  .output(GetTriggerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
