import { os } from '@orpc/server'
import { DeleteArchiveRequestSchema, DeleteArchiveResponseSchema } from '../components'

export const postXAmzTargetAWSEventsDeleteArchive = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSEvents.DeleteArchive',
    description: 'Deletes the specified archive.',
    successDescription: 'Success',
  })
  .input(DeleteArchiveRequestSchema)
  .output(DeleteArchiveResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
