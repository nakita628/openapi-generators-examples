import { os } from '@orpc/server'
import { DisableSsoRequestSchema, DisableSsoResultSchema } from '../components'

export const postXAmzTargetDirectoryService20150416DisableSso = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.DisableSso',
    description: 'Disables single-sign on for a directory.',
    successDescription: 'Success',
  })
  .input(DisableSsoRequestSchema)
  .output(DisableSsoResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
