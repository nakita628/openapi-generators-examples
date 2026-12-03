import { os } from '@orpc/server'
import { UpdateArchiveRequestSchema, UpdateArchiveResponseSchema } from '../components'

export const postXAmzTargetAWSEventsUpdateArchive = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSEvents.UpdateArchive',
    description: 'Updates the specified archive.',
    successDescription: 'Success',
  })
  .input(UpdateArchiveRequestSchema)
  .output(UpdateArchiveResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
