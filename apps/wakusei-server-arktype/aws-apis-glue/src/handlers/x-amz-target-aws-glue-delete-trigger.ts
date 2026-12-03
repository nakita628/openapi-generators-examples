import { os } from '@orpc/server'
import { DeleteTriggerRequestSchema, DeleteTriggerResponseSchema } from '../components'

export const postXAmzTargetAWSGlueDeleteTrigger = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.DeleteTrigger',
    description:
      'Deletes a specified trigger. If the trigger is not found, no exception is thrown.',
    successDescription: 'Success',
  })
  .input(DeleteTriggerRequestSchema)
  .output(DeleteTriggerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
