import { os } from '@orpc/server'
import { StartAccessLoggingInputSchema, StartAccessLoggingOutputSchema } from '../components'

export const postXAmzTargetMediaStore20170901StartAccessLogging = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=MediaStore_20170901.StartAccessLogging',
    description:
      'Starts access logging on the specified container. When you enable access logging on a container, MediaStore delivers access logs for objects stored in that container to Amazon CloudWatch Logs.',
    successDescription: 'Success',
  })
  .input(StartAccessLoggingInputSchema)
  .output(StartAccessLoggingOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
