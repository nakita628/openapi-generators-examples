import { os } from '@orpc/server'
import { StopAccessLoggingInputSchema, StopAccessLoggingOutputSchema } from '../components'

export const postXAmzTargetMediaStore20170901StopAccessLogging = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=MediaStore_20170901.StopAccessLogging',
    description:
      'Stops access logging on the specified container. When you stop access logging on a container, MediaStore stops sending access logs to Amazon CloudWatch Logs. These access logs are not saved and are not retrievable.',
    successDescription: 'Success',
  })
  .input(StopAccessLoggingInputSchema)
  .output(StopAccessLoggingOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
